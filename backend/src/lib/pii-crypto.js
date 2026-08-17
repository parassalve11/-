import { createCipheriv, createDecipheriv, createHmac, createHash, randomBytes } from "node:crypto";
import { env } from "../config/env.js";
const DEVELOPMENT_ENCRYPTION_SEED = "swasthya-development-encryption-key";
const DEVELOPMENT_SIGNING_SEED = "swasthya-development-signing-key";
function decodeKey(value, developmentSeed, variableName) {
  if (!value) {
    if (env.NODE_ENV === "production") {
      throw new Error(`${variableName} is required in production`);
    }
    return createHash("sha256").update(developmentSeed).digest();
  }
  const decoded = Buffer.from(value, "base64");
  if (decoded.length !== 32) {
    throw new Error(`${variableName} must be a base64-encoded 32-byte key`);
  }
  return decoded;
}
function encryptionKey() {
  return decodeKey(env.PII_ENCRYPTION_KEY, DEVELOPMENT_ENCRYPTION_SEED, "PII_ENCRYPTION_KEY");
}
function signingKey() {
  return decodeKey(env.PII_SIGNING_KEY, DEVELOPMENT_SIGNING_SEED, "PII_SIGNING_KEY");
}
function encryptPii(plainText) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", encryptionKey(), iv);
  const ciphertext = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const authenticationTag = cipher.getAuthTag();
  return [
    "v1",
    iv.toString("base64url"),
    authenticationTag.toString("base64url"),
    ciphertext.toString("base64url")
  ].join(".");
}
function decryptPii(payload) {
  const [version, ivValue, authenticationTagValue, ciphertextValue] = payload.split(".");
  if (version !== "v1" || !ivValue || !authenticationTagValue || ciphertextValue === void 0) {
    throw new Error("Encrypted PII payload has an unsupported format");
  }
  const decipher = createDecipheriv(
    "aes-256-gcm",
    encryptionKey(),
    Buffer.from(ivValue, "base64url")
  );
  decipher.setAuthTag(Buffer.from(authenticationTagValue, "base64url"));
  return Buffer.concat([
    decipher.update(Buffer.from(ciphertextValue, "base64url")),
    decipher.final()
  ]).toString("utf8");
}
function createBlindIndex(value) {
  return createHmac("sha256", signingKey()).update(value).digest("hex");
}
export {
  createBlindIndex,
  decryptPii,
  encryptPii
};
