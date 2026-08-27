import { Schema, model } from "mongoose";
import { LAB_PARTNER_TIERS } from "../shared/index.js";

// Swasthya AI is sold to labs and LIMS vendors as a per-seat add-on to the
// health packages they already sell. A partner buys a block of seats (a "50
// patient package", say); one seat is consumed the first time a given patient
// is submitted, and repeat reports for that patient are free.
const PARTNER_PLANS = {
  basic: { seatsIncluded: 50, pricePerSeatInr: 149 },
  pro: { seatsIncluded: 250, pricePerSeatInr: 119 },
  enterprise: { seatsIncluded: 1000, pricePerSeatInr: 89 }
};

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
    // The lab's own name for the bundle it resells, shown on its dashboard and
    // on the patient's report ("Included with your Sanjeevani Full Body check").
    packageName: { type: String, default: null, trim: true, maxlength: 120 },
    seatsPurchased: { type: Number, required: true, default: 50, min: 0 },
    seatsUsed: { type: Number, required: true, default: 0, min: 0 },
    billingContactEmail: { type: String, default: null, trim: true, maxlength: 254 },
    renewsAt: { type: Date, default: null },
    active: { type: Boolean, required: true, default: true, index: true }
  },
  {
    timestamps: true,
    versionKey: false
  }
);
const LabPartnerModel = model("LabPartner", labPartnerSchema);

function partnerSubscription(partner) {
  const plan = PARTNER_PLANS[partner.subscriptionTier] ?? PARTNER_PLANS.basic;
  const seatsPurchased = partner.seatsPurchased ?? plan.seatsIncluded;
  const seatsUsed = partner.seatsUsed ?? 0;
  return {
    labName: partner.labName,
    tier: partner.subscriptionTier,
    packageName: partner.packageName ?? null,
    seatsPurchased,
    seatsUsed,
    seatsRemaining: Math.max(0, seatsPurchased - seatsUsed),
    pricePerSeatInr: plan.pricePerSeatInr,
    monthlyValueInr: seatsPurchased * plan.pricePerSeatInr,
    renewsAt: partner.renewsAt?.toISOString() ?? null,
    webhookConfigured: Boolean(partner.webhookUrl),
    active: partner.active
  };
}

export {
  LAB_PARTNER_TIERS,
  LabPartnerModel,
  PARTNER_PLANS,
  partnerSubscription
};
