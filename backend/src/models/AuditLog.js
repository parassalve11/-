import { Schema, model } from "mongoose";
const auditLogSchema = new Schema(
  {
    reportId: { type: Schema.Types.ObjectId, ref: "Report", default: null, index: true },
    action: {
      type: String,
      enum: [
        "OCR_EXTRACTION",
        "AI_HEADER_PARSING",
        "AI_PARAMETER_PARSING",
        "AI_INTERPRETATION",
        "AI_CHAT",
        "CRITICAL_NOTIFICATION",
        "FOLLOW_UP_REMINDER",
        "LIMS_WEBHOOK_DELIVERY",
        "DATA_DELETE"
      ],
      required: true,
      index: true
    },
    requestHash: { type: String, required: true },
    provider: { type: String, required: true },
    model: { type: String, default: null },
    outcome: { type: String, enum: ["success", "failure"], required: true },
    responseSnapshotEncrypted: { type: String, required: true, select: false },
    timestamp: { type: Date, default: Date.now, immutable: true, index: true }
  },
  {
    versionKey: false,
    timestamps: false
  }
);
auditLogSchema.index({ reportId: 1, timestamp: -1 });
const AuditLogModel = model("AuditLog", auditLogSchema);
export {
  AuditLogModel
};
