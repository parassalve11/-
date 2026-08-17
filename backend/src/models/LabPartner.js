import { Schema, model } from "mongoose";
const LAB_PARTNER_TIERS = ["basic", "pro", "enterprise"];
const labPartnerSchema = new Schema(
  {
    labName: { type: String, required: true, trim: true, maxlength: 150 },
    apiKeyHash: { type: String, required: true, unique: true, select: false },
    apiKeyPrefix: { type: String, required: true, index: true },
    webhookUrl: { type: String, default: null },
    subscriptionTier: {
      type: String,
      enum: LAB_PARTNER_TIERS,
      required: true,
      default: "basic"
    },
    active: { type: Boolean, required: true, default: true, index: true }
  },
  {
    timestamps: true,
    versionKey: false
  }
);
const LabPartnerModel = model("LabPartner", labPartnerSchema);
export {
  LAB_PARTNER_TIERS,
  LabPartnerModel
};
