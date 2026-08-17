import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { env } from "../config/env.js";
const DEVELOPMENT_API_KEY_PEPPER = "swasthya-development-lims-api-key-pepper";
const DEVELOPMENT_WEBHOOK_SECRET = "swasthya-development-webhook-signing-secret";
function productionRequiredSecret(configured, developmentValue, variableName) {
  if (configured) return configured;
  if (env.NODE_ENV === "production") {
    throw new Error(`${variableName} is required in production`);
  }
  return developmentValue;
}
function apiKeyPepper() {
  return productionRequiredSecret(
    env.LIMS_API_KEY_PEPPER,
    DEVELOPMENT_API_KEY_PEPPER,
    "LIMS_API_KEY_PEPPER"
  );
}
function webhookMasterSecret() {
  return productionRequiredSecret(
    env.LIMS_WEBHOOK_SIGNING_SECRET,
    DEVELOPMENT_WEBHOOK_SECRET,
    "LIMS_WEBHOOK_SIGNING_SECRET"
  );
}
function generateLimsApiKey() {
  return `swasthya_lims_${randomBytes(32).toString("base64url")}`;
}
function hashLimsApiKey(apiKey) {
  return createHmac("sha256", apiKeyPepper()).update(apiKey).digest("hex");
}
function limsApiKeyPrefix(apiKey) {
  return apiKey.slice(0, 22);
}
function webhookSecretForPartner(partnerId) {
  return createHmac("sha256", webhookMasterSecret()).update(`partner:${partnerId}`).digest("base64url");
}
function signWebhookPayload(secret, timestamp, body) {
  return `sha256=${createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex")}`;
}
function verifyWebhookSignature(secret, timestamp, body, signature) {
  const expected = Buffer.from(signWebhookPayload(secret, timestamp, body));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}
export {
  generateLimsApiKey,
  hashLimsApiKey,
  limsApiKeyPrefix,
  signWebhookPayload,
  verifyWebhookSignature,
  webhookSecretForPartner
};
