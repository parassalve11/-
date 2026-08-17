import { MEDICAL_DISCLAIMER } from "../shared/index.js";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import cron from "node-cron";
import { env } from "../config/env.js";
import { decryptPii } from "../lib/pii-crypto.js";
import { signWebhookPayload, webhookSecretForPartner } from "../lib/lims-credentials.js";
import { LabPartnerModel } from "../models/LabPartner.js";
import { ReportModel } from "../models/Report.js";
import { createAuditEvent } from "./audit.js";
const DELIVERY_TIMEOUT_MS = 1e4;
const RETRY_DELAYS_MS = [6e4, 5 * 6e4, 30 * 6e4, 2 * 60 * 6e4];
function isPrivateIpv4(address) {
  const parts = address.split(".").map(Number);
  const [first, second] = parts;
  if (parts.length !== 4 || first === void 0 || second === void 0) return true;
  return first === 0 || first === 10 || first === 127 || first === 100 && second >= 64 && second <= 127 || first === 169 && second === 254 || first === 172 && second >= 16 && second <= 31 || first === 192 && second === 168 || first === 192 && second === 0 || first === 192 && second === 2 || first === 198 && (second === 18 || second === 19 || second === 51) || first === 203 && second === 0 || first >= 224;
}
function isPrivateNetworkAddress(address) {
  const normalized = address.toLowerCase();
  if (isIP(normalized) === 4) return isPrivateIpv4(normalized);
  if (isIP(normalized) !== 6) return true;
  if (normalized.startsWith("::ffff:")) {
    return isPrivateIpv4(normalized.slice("::ffff:".length));
  }
  return normalized === "::" || normalized === "::1" || normalized.startsWith("fc") || normalized.startsWith("fd") || /^fe[89ab]/.test(normalized);
}
async function assertSafeWebhookUrl(value, resolver = (hostname) => lookup(hostname, { all: true })) {
  if (value.length > 2048) throw new Error("WEBHOOK_URL_TOO_LONG");
  const url = new URL(value);
  if (url.username || url.password) throw new Error("WEBHOOK_URL_CREDENTIALS_FORBIDDEN");
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("WEBHOOK_PROTOCOL_FORBIDDEN");
  if (env.NODE_ENV === "production" && url.protocol !== "https:") {
    throw new Error("WEBHOOK_HTTPS_REQUIRED");
  }
  const developmentLoopback = env.NODE_ENV !== "production" && ["localhost", "127.0.0.1", "::1"].includes(url.hostname.toLowerCase());
  if (developmentLoopback) return url;
  const addresses = isIP(url.hostname) ? [{ address: url.hostname, family: isIP(url.hostname) }] : await resolver(url.hostname);
  if (addresses.length === 0 || addresses.some((entry) => isPrivateNetworkAddress(entry.address))) {
    throw new Error("WEBHOOK_PRIVATE_NETWORK_FORBIDDEN");
  }
  return url;
}
function toLimsReportStatus(report) {
  const externalReportId = report.externalReportIdEncrypted ? decryptPii(report.externalReportIdEncrypted) : null;
  return {
    reportId: report.id,
    externalReportId,
    processingStatus: report.processingStatus,
    reportType: report.reportType ?? null,
    clinicalStatus: report.aiStatus ?? null,
    hasCriticalValues: report.hasCriticalValues,
    nextFollowUpDate: report.nextFollowUpDate?.toISOString() ?? null,
    processingCompletedAt: report.processingCompletedAt?.toISOString() ?? null,
    errorCode: report.pipelineErrorCode ?? null,
    webhook: {
      status: report.webhookStatus,
      attempts: report.webhookAttempts,
      deliveredAt: report.webhookDeliveredAt?.toISOString() ?? null
    },
    disclaimer: report.processingStatus === "completed" ? MEDICAL_DISCLAIMER : null
  };
}
function webhookEvent(report) {
  return {
    id: report.webhookEventId,
    type: report.processingStatus === "completed" ? "report.processing.completed" : "report.processing.failed",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    data: toLimsReportStatus(report)
  };
}
let webhookFetch = fetch;
function setWebhookFetchForTests(value) {
  if (env.NODE_ENV !== "test") throw new Error("Webhook fetch injection is test-only");
  webhookFetch = value;
}
function retryAt(attempts) {
  const delay = RETRY_DELAYS_MS[Math.min(attempts - 1, RETRY_DELAYS_MS.length - 1)] ?? RETRY_DELAYS_MS.at(-1);
  return new Date(Date.now() + delay);
}
async function deliverReportWebhook(reportId) {
  const now = /* @__PURE__ */ new Date();
  const staleSending = new Date(now.getTime() - 5 * 6e4);
  const report = await ReportModel.findOneAndUpdate(
    {
      _id: reportId,
      labPartnerId: { $ne: null },
      processingStatus: { $in: ["completed", "failed"] },
      webhookAttempts: { $lt: env.LIMS_WEBHOOK_MAX_ATTEMPTS },
      $or: [
        {
          webhookStatus: { $in: ["pending", "failed"] },
          webhookNextAttemptAt: { $lte: now }
        },
        {
          webhookStatus: "sending",
          webhookLastAttemptAt: { $lte: staleSending }
        }
      ]
    },
    {
      $set: {
        webhookStatus: "sending",
        webhookLastAttemptAt: now,
        webhookLastErrorCode: null
      },
      $inc: { webhookAttempts: 1 }
    },
    { new: true }
  ).select("+externalReportIdEncrypted");
  if (!report?.labPartnerId) return false;
  const partner = await LabPartnerModel.findById(report.labPartnerId);
  if (!partner?.active || !partner.webhookUrl) {
    await ReportModel.updateOne(
      { _id: report._id, webhookStatus: "sending" },
      {
        $set: {
          webhookStatus: "not_applicable",
          webhookNextAttemptAt: null,
          webhookLastErrorCode: partner?.active ? "WEBHOOK_NOT_CONFIGURED" : "PARTNER_INACTIVE"
        }
      }
    );
    return false;
  }
  const event = webhookEvent(report);
  const body = JSON.stringify(event);
  const timestamp = Math.floor(Date.now() / 1e3).toString();
  let outcome = "failure";
  let responseCode = "NETWORK_ERROR";
  try {
    const url = await assertSafeWebhookUrl(partner.webhookUrl);
    const response = await webhookFetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Swasthya-LIMS-Webhook/1.0",
        "X-Swasthya-Event-Id": report.webhookEventId ?? "",
        "X-Swasthya-Timestamp": timestamp,
        "X-Swasthya-Signature": signWebhookPayload(
          webhookSecretForPartner(partner.id),
          timestamp,
          body
        )
      },
      body,
      redirect: "error",
      signal: AbortSignal.timeout(DELIVERY_TIMEOUT_MS)
    });
    if (!response.ok) {
      responseCode = `HTTP_${response.status}`;
      throw new Error(responseCode);
    }
    outcome = "success";
    responseCode = `HTTP_${response.status}`;
    await ReportModel.updateOne(
      { _id: report._id, webhookStatus: "sending" },
      {
        $set: {
          webhookStatus: "delivered",
          webhookDeliveredAt: /* @__PURE__ */ new Date(),
          webhookNextAttemptAt: null,
          webhookLastErrorCode: null
        }
      }
    );
  } catch (error) {
    if (error instanceof Error && error.message.startsWith("WEBHOOK_")) {
      responseCode = error.message;
    }
    await ReportModel.updateOne(
      { _id: report._id, webhookStatus: "sending" },
      {
        $set: {
          webhookStatus: "failed",
          webhookNextAttemptAt: report.webhookAttempts < env.LIMS_WEBHOOK_MAX_ATTEMPTS ? retryAt(report.webhookAttempts) : null,
          webhookLastErrorCode: responseCode
        }
      }
    );
  }
  await createAuditEvent({
    reportId: report.id,
    action: "LIMS_WEBHOOK_DELIVERY",
    requestInput: body,
    provider: "partner-webhook",
    outcome,
    responseSnapshot: {
      eventId: report.webhookEventId,
      attempt: report.webhookAttempts,
      responseCode
    }
  }).catch(() => {
    console.error("LIMS webhook audit write failed", { reportId: report.id });
  });
  return outcome === "success";
}
function scheduleReportWebhookDelivery(reportId) {
  setImmediate(() => {
    void deliverReportWebhook(reportId).catch(() => {
      console.error("LIMS webhook delivery failed", { reportId });
    });
  });
}
async function runDueWebhookDeliveries(now = /* @__PURE__ */ new Date()) {
  const reports = await ReportModel.find({
    labPartnerId: { $ne: null },
    processingStatus: { $in: ["completed", "failed"] },
    webhookStatus: { $in: ["pending", "failed"] },
    webhookAttempts: { $lt: env.LIMS_WEBHOOK_MAX_ATTEMPTS },
    webhookNextAttemptAt: { $lte: now }
  }).select("_id").limit(100);
  const results = await Promise.allSettled(
    reports.map((report) => deliverReportWebhook(report.id))
  );
  return {
    scanned: reports.length,
    delivered: results.filter((result) => result.status === "fulfilled" && result.value).length,
    failed: results.filter((result) => result.status === "rejected" || !result.value).length
  };
}
let webhookTask = null;
function startWebhookDeliveryCron() {
  if (!env.LIMS_WEBHOOK_CRON_ENABLED || webhookTask) return webhookTask;
  webhookTask = cron.schedule(
    env.LIMS_WEBHOOK_CRON_SCHEDULE,
    () => {
      void runDueWebhookDeliveries().catch(() => {
        console.error("LIMS webhook retry cron failed");
      });
    },
    { timezone: "Asia/Kolkata" }
  );
  return webhookTask;
}
export {
  assertSafeWebhookUrl,
  deliverReportWebhook,
  isPrivateNetworkAddress,
  runDueWebhookDeliveries,
  scheduleReportWebhookDelivery,
  setWebhookFetchForTests,
  startWebhookDeliveryCron,
  toLimsReportStatus
};
