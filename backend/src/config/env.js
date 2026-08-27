import { z } from "zod";
const optionalString = z.preprocess(
  (value) => value === "" ? void 0 : value,
  z.string().optional()
);
const optionalJwtSecret = z.preprocess(
  (value) => value === "" ? void 0 : value,
  z.string().min(32, "JWT_SECRET must contain at least 32 characters").optional()
);
// CLIENT_URL holds the browser origins allowed through CORS. It accepts one
// origin or a comma-separated list, and an entry may use `*` as a wildcard for a
// single hostname label so that Vercel preview deployments, whose URLs are
// generated per branch, are covered by one pattern.
const ORIGIN_PATTERN = /^https?:\/\/[a-z0-9*.-]+(:\d+)?$/i;
function splitOrigins(value) {
  return value.split(",").map((entry) => entry.trim().replace(/\/+$/, "")).filter(Boolean);
}
const booleanFromString = z.preprocess((value) => {
  if (value === "true") return true;
  if (value === "false") return false;
  return value;
}, z.boolean());
const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(4e3),
  CLIENT_URL: z.string().default("http://localhost:3000").refine(
    (value) => {
      const origins = splitOrigins(value);
      return origins.length > 0 && origins.every((origin) => ORIGIN_PATTERN.test(origin));
    },
    "CLIENT_URL must be an origin, or a comma-separated list of origins, such as https://app.example.com,http://localhost:3000"
  ),
  MONGODB_URI: z.string().min(1).default("mongodb://localhost:27017/swasthya"),
  JWT_SECRET: optionalJwtSecret,
  JWT_EXPIRES_IN: z.string().default("7d"),
  PII_ENCRYPTION_KEY: optionalString,
  PII_SIGNING_KEY: optionalString,
  OTP_PROVIDER: z.enum(["twilio", "mock"]).default("mock"),
  TWILIO_ACCOUNT_SID: optionalString,
  TWILIO_AUTH_TOKEN: optionalString,
  TWILIO_API_KEY_SID: optionalString,
  TWILIO_API_KEY_SECRET: optionalString,
  TWILIO_VERIFY_SERVICE_SID: optionalString,
  TWILIO_PHONE_NUMBER: optionalString,
  OCR_PROVIDER: z.enum(["auto", "google", "tesseract", "mock"]).default("auto"),
  GOOGLE_CLOUD_PROJECT_ID: optionalString,
  GOOGLE_APPLICATION_CREDENTIALS: optionalString,
  OCR_MAX_PDF_PAGES: z.coerce.number().int().min(1).max(25).default(10),
  AI_PROVIDER: z.enum(["openai", "mock"]).default("mock"),
  OPENAI_API_KEY: optionalString,
  OPENAI_INTERPRETATION_MODEL: z.string().default("gpt-4o"),
  OPENAI_PARSING_MODEL: z.string().default("gpt-4o-mini"),
  AI_MAX_OCR_CHARS: z.coerce.number().int().min(1e4).max(5e5).default(12e4),
  PROCESS_REPORTS_INLINE: booleanFromString.default(false),
  UPLOADTHING_TOKEN: optionalString,
  UPLOADTHING_FILE_URL_TTL_SECONDS: z.coerce.number().int().min(60).max(604800).default(300),
  NOTIFICATION_PROVIDER: z.enum(["twilio", "mock"]).default("mock"),
  EMAIL_PROVIDER: z.enum(["smtp", "mock"]).default("mock"),
  SMTP_HOST: optionalString,
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_SECURE: booleanFromString.default(false),
  SMTP_USER: optionalString,
  SMTP_PASSWORD: optionalString,
  EMAIL_FROM: optionalString,
  REMINDER_CRON_ENABLED: booleanFromString.default(true),
  REMINDER_CRON_SCHEDULE: z.string().default("0 9 * * *"),
  CRON_SECRET: optionalString,
  LIMS_API_KEY_PEPPER: optionalString,
  LIMS_WEBHOOK_SIGNING_SECRET: optionalString,
  LIMS_WEBHOOK_CRON_ENABLED: booleanFromString.default(true),
  LIMS_WEBHOOK_CRON_SCHEDULE: z.string().default("* * * * *"),
  LIMS_WEBHOOK_MAX_ATTEMPTS: z.coerce.number().int().min(1).max(20).default(5)
});
const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  throw new Error(`Invalid server configuration: ${z.prettifyError(parsed.error)}`);
}
const env = parsed.data;
function toOriginMatcher(origin) {
  if (!origin.includes("*")) {
    const expected = origin.toLowerCase();
    return (candidate) => candidate.toLowerCase() === expected;
  }
  // Escape every regex metacharacter except `*`, then let `*` stand for one
  // hostname label. Keeping the wildcard dot-free stops `https://*.example.com`
  // from also matching a deeper host an attacker controls.
  const source = origin.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, "[a-z0-9-]+");
  const pattern = new RegExp(`^${source}$`, "i");
  return (candidate) => pattern.test(candidate);
}
const clientOrigins = splitOrigins(env.CLIENT_URL);
const clientOriginMatchers = clientOrigins.map(toOriginMatcher);
function isAllowedOrigin(origin) {
  return clientOriginMatchers.some((matches) => matches(origin));
}
function assertRuntimeConfiguration() {
  if (env.NODE_ENV !== "production") {
    return;
  }
  const missing = [];
  for (const key of ["JWT_SECRET", "PII_ENCRYPTION_KEY", "PII_SIGNING_KEY"]) {
    if (!env[key]) {
      missing.push(key);
    }
  }
  if (env.OTP_PROVIDER !== "twilio") {
    missing.push("OTP_PROVIDER=twilio");
  }
  for (const key of ["TWILIO_ACCOUNT_SID", "TWILIO_VERIFY_SERVICE_SID"]) {
    if (!env[key]) {
      missing.push(key);
    }
  }
  const hasTwilioApiKey = Boolean(env.TWILIO_API_KEY_SID && env.TWILIO_API_KEY_SECRET);
  if (!hasTwilioApiKey && !env.TWILIO_AUTH_TOKEN) {
    missing.push("TWILIO_API_KEY_SID + TWILIO_API_KEY_SECRET or TWILIO_AUTH_TOKEN");
  }
  if (!env.UPLOADTHING_TOKEN) {
    missing.push("UPLOADTHING_TOKEN");
  }
  if (env.OCR_PROVIDER === "mock") {
    missing.push("OCR_PROVIDER=auto|google|tesseract");
  }
  if (env.AI_PROVIDER !== "openai" || !env.OPENAI_API_KEY) {
    missing.push("AI_PROVIDER=openai and OPENAI_API_KEY");
  }
  if (env.NOTIFICATION_PROVIDER !== "twilio" || !env.TWILIO_PHONE_NUMBER) {
    missing.push("NOTIFICATION_PROVIDER=twilio and TWILIO_PHONE_NUMBER");
  }
  if (env.EMAIL_PROVIDER !== "smtp" || !env.SMTP_HOST || !env.EMAIL_FROM) {
    missing.push("EMAIL_PROVIDER=smtp, SMTP_HOST, and EMAIL_FROM");
  }
  if (!env.CRON_SECRET) {
    missing.push("CRON_SECRET");
  }
  if (!env.LIMS_API_KEY_PEPPER) {
    missing.push("LIMS_API_KEY_PEPPER");
  }
  if (!env.LIMS_WEBHOOK_SIGNING_SECRET) {
    missing.push("LIMS_WEBHOOK_SIGNING_SECRET");
  }
  if (missing.length > 0) {
    throw new Error(`Production configuration is incomplete: ${missing.join(", ")}`);
  }
}
export {
  assertRuntimeConfiguration,
  clientOrigins,
  env,
  isAllowedOrigin
};
