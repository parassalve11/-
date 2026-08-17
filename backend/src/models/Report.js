import { Schema, model } from "mongoose";
const reportSchema = new Schema(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    labPartnerId: { type: Schema.Types.ObjectId, ref: "LabPartner", default: null, index: true },
    externalReportIdHash: { type: String, default: null, select: false },
    externalReportIdEncrypted: { type: String, default: null, select: false },
    externalPatientIdEncrypted: { type: String, default: null, select: false },
    fileKey: { type: String, required: true, unique: true },
    fileUrl: { type: String, required: true },
    mimeType: {
      type: String,
      enum: ["application/pdf", "image/jpeg", "image/png"],
      required: true
    },
    sizeBytes: { type: Number, required: true, min: 1, max: 10 * 1024 * 1024 },
    reportType: { type: String, default: null },
    processingStatus: {
      type: String,
      enum: ["uploaded", "processing", "completed", "failed"],
      default: "uploaded",
      required: true
    },
    ocrTextEncrypted: { type: String, default: null, select: false },
    medicalDataEncrypted: { type: String, default: null, select: false },
    aiStatus: {
      type: String,
      enum: ["Normal", "Borderline", "Critical"],
      default: null,
      index: true
    },
    hasCriticalValues: { type: Boolean, default: false, index: true },
    pipelineErrorCode: { type: String, default: null },
    nextFollowUpDate: { type: Date, default: null },
    reminderSent: { type: Boolean, default: false },
    criticalAlertSent: { type: Boolean, default: false },
    processingStartedAt: { type: Date, default: null },
    processingCompletedAt: { type: Date, default: null },
    webhookEventId: { type: String, default: null },
    webhookStatus: {
      type: String,
      enum: ["not_applicable", "pending", "sending", "delivered", "failed"],
      default: "not_applicable",
      required: true,
      index: true
    },
    webhookAttempts: { type: Number, default: 0, required: true, min: 0 },
    webhookLastAttemptAt: { type: Date, default: null },
    webhookNextAttemptAt: { type: Date, default: null },
    webhookDeliveredAt: { type: Date, default: null },
    webhookLastErrorCode: { type: String, default: null }
  },
  {
    timestamps: true,
    versionKey: false
  }
);
reportSchema.index({ userId: 1, createdAt: -1 });
reportSchema.index(
  { labPartnerId: 1, externalReportIdHash: 1 },
  {
    unique: true,
    partialFilterExpression: {
      labPartnerId: { $type: "objectId" },
      externalReportIdHash: { $type: "string" }
    }
  }
);
const ReportModel = model("Report", reportSchema);
export {
  ReportModel
};
