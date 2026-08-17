import {
  MEDICAL_DISCLAIMER
} from "../shared/index.js";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { decryptPii, encryptPii } from "../lib/pii-crypto.js";
import { ReportModel } from "../models/Report.js";
import { calculateFollowUpDate } from "./follow-up.js";
import { scheduleReportWebhookDelivery } from "./lims-webhooks.js";
import { getMedicalAiService } from "./medical-ai.js";
import {
  containsUnsafeMedicalAdvice,
  enforceDeterministicFlags,
  safeFallbackGuidance,
  statusFromParameters
} from "./medical-safety.js";
import { sendCriticalAlert } from "./notifications.js";
import { getStorageService } from "./storage.js";
function buildAiSummary(status, interpretation, modelUsed, generatedAt = /* @__PURE__ */ new Date()) {
  let explanation = interpretation.explanation;
  if (status === "Critical" && !/seek immediate medical attention/i.test(explanation)) {
    explanation = `Seek immediate medical attention. ${explanation}`;
  }
  return {
    explanation,
    status,
    disclaimer: MEDICAL_DISCLAIMER,
    pathyGuidance: interpretation.pathyGuidance,
    modelUsed,
    generatedAt: generatedAt.toISOString()
  };
}
async function processReport(reportId) {
  const report = await ReportModel.findOneAndUpdate(
    {
      _id: reportId,
      processingStatus: { $in: ["uploaded", "failed"] }
    },
    {
      $set: {
        processingStatus: "processing",
        processingStartedAt: /* @__PURE__ */ new Date(),
        processingCompletedAt: null,
        pipelineErrorCode: null
      }
    },
    { new: true }
  );
  if (!report) {
    return;
  }
  try {
    const storedFile = await getStorageService().read(report.fileKey, report.mimeType);
    const { getOcrService } = await import("./ocr.js");
    const ocr = await getOcrService().extract(report.id, storedFile.bytes, storedFile.contentType);
    if (ocr.text.length > env.AI_MAX_OCR_CHARS) {
      throw new AppError(
        422,
        "OCR_TEXT_LIMIT_EXCEEDED",
        "The extracted report text is too large to process safely."
      );
    }
    report.ocrTextEncrypted = encryptPii(ocr.text);
    const aiService = getMedicalAiService();
    const [header, extractedParameters] = await Promise.all([
      aiService.parseHeader(report.id, ocr.text),
      aiService.parseParameters(report.id, ocr.text)
    ]);
    if (extractedParameters.length === 0) {
      throw new AppError(
        422,
        "NO_LAB_PARAMETERS_FOUND",
        "No laboratory parameters could be identified in the report."
      );
    }
    const parameters = enforceDeterministicFlags(extractedParameters);
    const status = statusFromParameters(parameters);
    let interpretation = await aiService.interpret(report.id, {
      patientContext: {
        age: header.age,
        gender: header.gender,
        reportType: header.reportType
      },
      parameters,
      deterministicStatus: status
    });
    if (containsUnsafeMedicalAdvice(interpretation)) {
      interpretation = await aiService.interpret(report.id, {
        patientContext: {
          age: header.age,
          gender: header.gender,
          reportType: header.reportType
        },
        parameters,
        deterministicStatus: status
      });
    }
    const safeInterpretation = containsUnsafeMedicalAdvice(interpretation) ? safeFallbackGuidance(status) : interpretation;
    const aiSummary = buildAiSummary(status, safeInterpretation, aiService.interpretationModel);
    const medicalData = { header, parameters, aiSummary };
    const hasCriticalValues = status === "Critical";
    report.reportType = header.reportType ?? report.reportType ?? "Pathology Report";
    report.medicalDataEncrypted = encryptPii(JSON.stringify(medicalData));
    report.aiStatus = status;
    report.hasCriticalValues = hasCriticalValues;
    report.nextFollowUpDate = calculateFollowUpDate(status, parameters);
    report.processingStatus = "completed";
    report.processingCompletedAt = /* @__PURE__ */ new Date();
    report.pipelineErrorCode = null;
    await report.save();
    if (hasCriticalValues && !report.criticalAlertSent) {
      const delivered = await sendCriticalAlert(report.id);
      if (delivered) {
        await ReportModel.updateOne(
          { _id: report._id, criticalAlertSent: false },
          { $set: { criticalAlertSent: true } }
        );
      }
    }
    if (report.labPartnerId) {
      scheduleReportWebhookDelivery(report.id);
    }
  } catch (error) {
    await ReportModel.updateOne(
      { _id: report._id },
      {
        $set: {
          processingStatus: "failed",
          processingCompletedAt: /* @__PURE__ */ new Date(),
          pipelineErrorCode: error instanceof AppError ? error.code : "REPORT_PIPELINE_FAILED"
        }
      }
    );
    if (report.labPartnerId) {
      scheduleReportWebhookDelivery(report.id);
    }
    throw error;
  }
}
async function triggerReportProcessing(reportId) {
  if (env.PROCESS_REPORTS_INLINE) {
    await processReport(reportId);
    return;
  }
  setImmediate(() => {
    void processReport(reportId).catch(() => {
      console.error("Report processing failed", { reportId });
    });
  });
}
function decryptMedicalData(encrypted) {
  return JSON.parse(decryptPii(encrypted));
}
export {
  buildAiSummary,
  decryptMedicalData,
  processReport,
  triggerReportProcessing
};
