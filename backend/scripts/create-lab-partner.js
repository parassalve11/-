import "dotenv/config";
import mongoose from "mongoose";
import { env } from "../src/config/env.js";
import {
  generateLimsApiKey,
  hashLimsApiKey,
  limsApiKeyPrefix,
  webhookSecretForPartner
} from "../src/lib/lims-credentials.js";
import {
  LAB_PARTNER_TIERS,
  LabPartnerModel,
  PARTNER_PLANS,
  partnerSubscription
} from "../src/models/LabPartner.js";
import { assertSafeWebhookUrl } from "../src/services/lims-webhooks.js";
async function createPartner() {
  const labName = process.env.LAB_PARTNER_NAME?.trim();
  const webhookUrl = process.env.LAB_PARTNER_WEBHOOK_URL?.trim() || null;
  const tier = process.env.LAB_PARTNER_TIER?.trim() || "basic";
  // The lab's own bundle name, and how many patient seats it has bought. Seats
  // default to the tier's included allowance so a plain provisioning run still
  // produces a usable package.
  const packageName = process.env.LAB_PARTNER_PACKAGE?.trim() || null;
  const billingContactEmail = process.env.LAB_PARTNER_BILLING_EMAIL?.trim() || null;
  const seatsInput = process.env.LAB_PARTNER_SEATS?.trim();
  if (!labName || labName.length > 150) {
    throw new Error("LAB_PARTNER_NAME is required and must be at most 150 characters");
  }
  if (!LAB_PARTNER_TIERS.includes(tier)) {
    throw new Error(`LAB_PARTNER_TIER must be one of: ${LAB_PARTNER_TIERS.join(", ")}`);
  }
  const seatsPurchased = seatsInput ? Number(seatsInput) : PARTNER_PLANS[tier].seatsIncluded;
  if (!Number.isInteger(seatsPurchased) || seatsPurchased < 1) {
    throw new Error("LAB_PARTNER_SEATS must be a whole number of seats, at least 1");
  }
  if (webhookUrl) await assertSafeWebhookUrl(webhookUrl);
  await mongoose.connect(env.MONGODB_URI);
  const apiKey = generateLimsApiKey();
  const partner = await LabPartnerModel.create({
    labName,
    apiKeyHash: hashLimsApiKey(apiKey),
    apiKeyPrefix: limsApiKeyPrefix(apiKey),
    webhookUrl,
    subscriptionTier: tier,
    packageName,
    billingContactEmail,
    seatsPurchased
  });
  console.log(
    JSON.stringify(
      {
        partnerId: partner.id,
        labName: partner.labName,
        subscription: partnerSubscription(partner),
        apiKey,
        webhookSigningSecret: webhookSecretForPartner(partner.id),
        message: "Store both credentials now. The API key is hashed and cannot be retrieved later."
      },
      null,
      2
    )
  );
}
createPartner().catch((error) => {
  console.error(error instanceof Error ? error.message : "Partner creation failed");
  process.exitCode = 1;
}).finally(async () => {
  await mongoose.disconnect();
});
