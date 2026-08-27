import mongoose from "mongoose";
import { z } from "zod";

import { AppError } from "../lib/app-error.js";
import { ReportModel } from "../models/Report.js";
import { chatQuotaFor, UserModel } from "../models/User.js";
import { getChatAiService } from "../services/chat-ai.js";
import { decryptMedicalData } from "../services/report-pipeline.js";
import { DEFAULT_LANGUAGE, FREE_CHAT_PROMPT_LIMIT, LANGUAGE_CODES } from "../shared/index.js";

const chatRequestSchema = z
  .object({
    reportId: z.string().trim().min(1).max(64).optional(),
    language: z.enum(LANGUAGE_CODES).optional(),
    messages: z
      .array(
        z
          .object({
            role: z.enum(["user", "assistant"]),
            content: z.string().trim().min(1).max(2000)
          })
          .strict()
      )
      .min(1)
      .max(20)
  })
  .strict();

function buildReportContext(report) {
  const medical = report.medicalDataEncrypted
    ? decryptMedicalData(report.medicalDataEncrypted)
    : null;
  if (!medical) {
    return {
      reportType: report.reportType ?? null,
      status: report.aiStatus ?? null,
      summary: null,
      parameters: []
    };
  }
  const parameters = (medical.parameters ?? []).slice(0, 20).map((parameter) => ({
    name: parameter.name,
    value: parameter.value,
    unit: parameter.unit ?? null,
    flag: parameter.flag,
    referenceRange: parameter.referenceRange ?? null
  }));
  return {
    reportType: medical.header?.reportType ?? report.reportType ?? null,
    status: medical.aiSummary?.status ?? report.aiStatus ?? null,
    summary: medical.aiSummary?.explanation ?? null,
    parameters
  };
}

export async function postChat(request, response) {
  const { messages, reportId, language } = chatRequestSchema.parse(request.body);

  if (messages[messages.length - 1].role !== "user") {
    throw new AppError(400, "INVALID_CHAT", "The latest message must come from the patient.");
  }

  const user = await UserModel.findById(request.auth.userId).select(
    "language subscriptionPlan chatPromptsUsed labPartnerId",
  );
  if (!user) {
    throw new AppError(404, "USER_NOT_FOUND", "The user account was not found.");
  }

  // Freemium gate. The quota is checked before the provider is called so a
  // blocked prompt never costs an AI request.
  const quota = chatQuotaFor(user);
  if (!quota.unlimited && quota.used >= FREE_CHAT_PROMPT_LIMIT) {
    throw new AppError(
      402,
      "CHAT_QUOTA_EXCEEDED",
      `You have used all ${FREE_CHAT_PROMPT_LIMIT} free questions. Subscribe to keep asking Swasthya AI about your reports.`,
      { quota },
    );
  }

  let report = null;
  if (reportId) {
    if (!mongoose.Types.ObjectId.isValid(reportId)) {
      throw new AppError(404, "REPORT_NOT_FOUND", "The report was not found.");
    }
    report = await ReportModel.findOne({
      _id: reportId,
      userId: request.auth.userId
    }).select("+medicalDataEncrypted");
    if (!report) {
      throw new AppError(404, "REPORT_NOT_FOUND", "The report was not found.");
    }
  } else {
    // Default grounding: the patient's most recent processed report.
    report = await ReportModel.findOne({
      userId: request.auth.userId,
      processingStatus: "completed"
    })
      .sort({ createdAt: -1 })
      .select("+medicalDataEncrypted");
  }

  const reportContext = report ? buildReportContext(report) : null;
  const result = await getChatAiService().reply({
    reportId: report?.id ?? null,
    messages,
    reportContext,
    language: language ?? user.language ?? DEFAULT_LANGUAGE
  });

  // Only a delivered answer is metered, so a provider outage never burns a
  // patient's free allowance.
  let nextQuota = quota;
  if (!quota.unlimited) {
    const updated = await UserModel.findByIdAndUpdate(
      user._id,
      { $inc: { chatPromptsUsed: 1 } },
      { new: true },
    ).select("subscriptionPlan chatPromptsUsed labPartnerId");
    nextQuota = chatQuotaFor(updated ?? user);
  }

  response.json({ ...result, quota: nextQuota });
}
