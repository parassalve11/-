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
  LabPartnerModel
} from "../src/models/LabPartner.js";
import { assertSafeWebhookUrl } from "../src/services/lims-webhooks.js";
async function createPartner() {
  const labName = process.env.LAB_PARTNER_NAME?.trim();
  const webhookUrl = process.env.LAB_PARTNER_WEBHOOK_URL?.trim() || null;
  const tier = process.env.LAB_PARTNER_TIER?.trim() || "basic";
  if (!labName || labName.length > 150) {
    throw new Error("LAB_PARTNER_NAME is required and must be at most 150 characters");
  }
  if (!LAB_PARTNER_TIERS.includes(tier)) {
    throw new Error(`LAB_PARTNER_TIER must be one of: ${LAB_PARTNER_TIERS.join(", ")}`);
  }
  if (webhookUrl) await assertSafeWebhookUrl(webhookUrl);
  await mongoose.connect(env.MONGODB_URI);
  const apiKey = generateLimsApiKey();
  const partner = await LabPartnerModel.create({
    labName,
    apiKeyHash: hashLimsApiKey(apiKey),
    apiKeyPrefix: limsApiKeyPrefix(apiKey),
    webhookUrl,
    subscriptionTier: tier
  });
  console.log(
    JSON.stringify(
      {
        partnerId: partner.id,
        labName: partner.labName,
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
