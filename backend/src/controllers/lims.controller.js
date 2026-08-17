import { randomUUID } from "node:crypto";
import { fileURLToPath } from "node:url";
import { Types } from "mongoose";
import { z } from "zod";

import { AppError } from "../lib/app-error.js";
import { createBlindIndex, encryptPii } from "../lib/pii-crypto.js";
import { normalizePhone } from "../lib/phone.js";
import { ReportModel } from "../models/Report.js";
import { UserModel } from "../models/User.js";
import { extensionForMimeType, validateReportBytes } from "../services/report-file.js";
import { triggerReportProcessing } from "../services/report-pipeline.js";
import { toLimsReportStatus } from "../services/lims-webhooks.js";
import { getStorageService } from "../services/storage.js";

const openApiPath = fileURLToPath(new URL("../../docs/openapi/lims-v1.yaml", import.meta.url));

const metadataSchema = z
  .object({
    externalReportId: z.string().trim().min(1).max(100),
    externalPatientId: z.string().trim().min(1).max(100).optional(),
    reportType: z.string().trim().min(1).max(100).optional(),
    patient: z.object({
      phone: z.string().min(8).max(20),
      name: z.string().trim().min(2).max(100),
      email: z.string().trim().email().max(254).optional(),
      age: z.number().int().min(0).max(125),
      gender: z.enum(["male", "female", "other"]),
    }),
    consent: z.object({
      obtained: z.literal(true),
      obtainedAt: z.string().datetime(),
      noticeVersion: z.string().trim().min(1).max(50),
    }),
  })
  .strict()
  .superRefine((metadata, context) => {
    if (new Date(metadata.consent.obtainedAt).getTime() > Date.now() + 5 * 60_000) {
      context.addIssue({
        code: "custom",
        path: ["consent", "obtainedAt"],
        message: "Consent timestamp cannot be in the future.",
      });
    }
  });

function parseMetadata(value) {
  if (typeof value !== "string") {
    throw new AppError(
      400,
      "LIMS_METADATA_REQUIRED",
      "Add the JSON metadata object as a multipart field.",
    );
  }

  try {
    return metadataSchema.parse(JSON.parse(value));
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new AppError(400, "INVALID_LIMS_METADATA", "The metadata field is not valid JSON.");
    }
    throw error;
  }
}

async function resolvePatient(metadata, partnerId) {
  const phone = normalizePhone(metadata.patient.phone);
  const phoneHash = createBlindIndex(phone);
  let user = await UserModel.findOne({ phoneHash }).select(
    "+phoneEncrypted +phoneHash +nameEncrypted +emailEncrypted",
  );

  if (!user) {
    try {
      user = await UserModel.create({
        phoneEncrypted: encryptPii(phone),
        phoneHash,
        nameEncrypted: encryptPii(metadata.patient.name),
        emailEncrypted: metadata.patient.email
          ? encryptPii(metadata.patient.email.toLowerCase())
          : null,
        age: metadata.patient.age,
        gender: metadata.patient.gender,
        role: "patient",
        consentGiven: true,
        consentTimestamp: new Date(metadata.consent.obtainedAt),
        consentSource: "lims_partner",
        consentNoticeVersion: metadata.consent.noticeVersion,
        labPartnerId: partnerId,
      });
    } catch (error) {
      if (error && typeof error === "object" && error.code === 11000) {
        user = await UserModel.findOne({ phoneHash }).select(
          "+phoneEncrypted +phoneHash +nameEncrypted +emailEncrypted",
        );
      } else {
        throw error;
      }
    }
  }

  if (!user || user.role !== "patient") {
    throw new AppError(
      409,
      "PATIENT_ACCOUNT_REQUIRED",
      "The supplied phone number is not associated with a patient account.",
    );
  }

  if (!user.nameEncrypted) user.nameEncrypted = encryptPii(metadata.patient.name);
  if (!user.emailEncrypted && metadata.patient.email) {
    user.emailEncrypted = encryptPii(metadata.patient.email.toLowerCase());
  }
  user.age ??= metadata.patient.age;
  user.gender ??= metadata.patient.gender;
  user.labPartnerId ??= new Types.ObjectId(partnerId);

  if (!user.consentGiven) {
    user.consentGiven = true;
    user.consentTimestamp = new Date(metadata.consent.obtainedAt);
    user.consentSource = "lims_partner";
    user.consentNoticeVersion = metadata.consent.noticeVersion;
  }

  await user.save();
  return user;
}

function limsReportKey(partnerId, mimeType) {
  const date = new Date();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  return `reports/lims/${partnerId}/${date.getUTCFullYear()}/${month}/${randomUUID()}.${extensionForMimeType(mimeType)}`;
}

export function getLimsOpenApi(_request, response) {
  response.sendFile(openApiPath);
}

export async function submitLimsReport(request, response) {
  if (!request.file) {
    throw new AppError(400, "FILE_REQUIRED", "Attach one pathology report file.");
  }

  const metadata = parseMetadata(request.body.metadata);
  const partnerId = request.limsPartner.partnerId;
  const externalReportIdHash = createBlindIndex(`${partnerId}:${metadata.externalReportId}`);
  const existing = await ReportModel.findOne({
    labPartnerId: partnerId,
    externalReportIdHash,
  }).select("+externalReportIdEncrypted");

  if (existing) {
    response.json({ report: toLimsReportStatus(existing) });
    return;
  }

  const mimeType = validateReportBytes(request.file.buffer, request.file.mimetype);
  const patient = await resolvePatient(metadata, partnerId);
  const stored = await getStorageService().store(
    limsReportKey(partnerId, mimeType),
    request.file.buffer,
    mimeType,
    patient.id,
  );
  const webhookConfigured = request.limsPartner.webhookConfigured;
  const report = await ReportModel.create({
    userId: patient._id,
    labPartnerId: partnerId,
    externalReportIdHash,
    externalReportIdEncrypted: encryptPii(metadata.externalReportId),
    externalPatientIdEncrypted: metadata.externalPatientId
      ? encryptPii(metadata.externalPatientId)
      : null,
    fileKey: stored.key,
    fileUrl: stored.url,
    mimeType,
    sizeBytes: stored.sizeBytes,
    reportType: metadata.reportType ?? null,
    processingStatus: "uploaded",
    webhookEventId: randomUUID(),
    webhookStatus: webhookConfigured ? "pending" : "not_applicable",
    webhookNextAttemptAt: webhookConfigured ? new Date() : null,
  });

  await triggerReportProcessing(report.id);
  const current =
    (await ReportModel.findById(report._id).select("+externalReportIdEncrypted")) ?? report;
  response
    .status(202)
    .location(`/api/lims/v1/reports/${report.id}/status`)
    .json({ report: toLimsReportStatus(current) });
}

export async function getLimsReportStatus(request, response) {
  const report = await ReportModel.findOne({
    _id: request.params.id,
    labPartnerId: request.limsPartner.partnerId,
  }).select("+externalReportIdEncrypted");

  if (!report) {
    throw new AppError(404, "LIMS_REPORT_NOT_FOUND", "The partner report was not found.");
  }

  response.json({ report: toLimsReportStatus(report) });
}
