import { randomUUID } from "node:crypto";

import { AppError } from "../lib/app-error.js";
import { ReportModel } from "../models/Report.js";
import { extensionForMimeType, validateReportBytes } from "../services/report-file.js";
import { decryptMedicalData, triggerReportProcessing } from "../services/report-pipeline.js";
import { getStorageService } from "../services/storage.js";

function reportKey(userId, mimeType) {
  const date = new Date();
  const datePath = [
    date.getUTCFullYear(),
    String(date.getUTCMonth() + 1).padStart(2, "0"),
  ].join("/");
  return `reports/${userId}/${datePath}/${randomUUID()}.${extensionForMimeType(mimeType)}`;
}

function toReportListItem(report) {
  return {
    id: report.id,
    reportType: report.reportType ?? null,
    mimeType: report.mimeType,
    sizeBytes: report.sizeBytes,
    processingStatus: report.processingStatus,
    aiStatus: report.aiStatus ?? null,
    hasCriticalValues: report.hasCriticalValues,
    nextFollowUpDate: report.nextFollowUpDate?.toISOString() ?? null,
    createdAt: report.createdAt.toISOString(),
  };
}

function toReportDetail(report) {
  const medicalData = report.medicalDataEncrypted
    ? decryptMedicalData(report.medicalDataEncrypted)
    : null;

  return {
    ...toReportListItem(report),
    parsedData: medicalData
      ? { header: medicalData.header, parameters: medicalData.parameters }
      : null,
    aiSummary: medicalData?.aiSummary ?? null,
    pipelineErrorCode: report.pipelineErrorCode ?? null,
  };
}

export async function uploadReport(request, response) {
  if (!request.file) {
    throw new AppError(400, "FILE_REQUIRED", "Attach one pathology report file.");
  }

  const mimeType = validateReportBytes(request.file.buffer, request.file.mimetype);
  const key = reportKey(request.auth.userId, mimeType);
  const stored = await getStorageService().store(
    key,
    request.file.buffer,
    mimeType,
    request.auth.userId,
  );
  const report = await ReportModel.create({
    userId: request.auth.userId,
    fileKey: stored.key,
    fileUrl: stored.url,
    mimeType,
    sizeBytes: stored.sizeBytes,
    processingStatus: "uploaded",
  });

  await triggerReportProcessing(report.id);
  const current =
    (await ReportModel.findById(report._id).select("+medicalDataEncrypted")) ?? report;
  response.status(201).json({ report: toReportListItem(current) });
}

export async function listReports(request, response) {
  const reports = await ReportModel.find({ userId: request.auth.userId })
    .sort({ createdAt: -1 })
    .limit(100);
  response.json({ reports: reports.map(toReportListItem) });
}

export async function getReport(request, response) {
  const report = await ReportModel.findOne({
    _id: request.params.id,
    userId: request.auth.userId,
  }).select("+medicalDataEncrypted");

  if (!report) {
    throw new AppError(404, "REPORT_NOT_FOUND", "The report was not found.");
  }

  response.json({ report: toReportDetail(report) });
}
