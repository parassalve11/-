const APP_NAME = "Swasthya AI";
const USER_ROLES = ["patient", "admin", "lab_partner"];
const GENDERS = ["male", "female", "other"];
const ALLOWED_REPORT_MIME_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const ALLOWED_AVATAR_MIME_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Reports below this size are almost always a cropped screenshot rather than a
// full pathology or sonography report, so the upload screen warns about them.
const MIN_USEFUL_REPORT_SIZE_BYTES = 2 * 1024 * 1024;
const MAX_REPORT_SIZE_BYTES = 10 * 1024 * 1024;

// Avatars are stored inline as a resized data URL, so the ceiling is small.
const MAX_AVATAR_DATA_URL_LENGTH = 400_000;

// Freemium: every patient may ask this many assistant questions before the
// subscription prompt appears. Paid plans are unmetered.
const FREE_CHAT_PROMPT_LIMIT = 3;
const SUBSCRIPTION_PLANS = ["free", "plus", "family"];

// B2B: labs and LIMS vendors buy Swasthya AI as a per-seat add-on to their own
// health packages, so a partner's plan is described by seats rather than usage.
const LAB_PARTNER_TIERS = ["basic", "pro", "enterprise"];

// The languages the assistant, report interpretation, and interface can use.
// `nativeName` is what a patient sees in the language picker.
const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English", nativeName: "English" },
  { code: "hi", name: "Hindi", nativeName: "हिन्दी" },
  { code: "mr", name: "Marathi", nativeName: "मराठी" },
  { code: "bn", name: "Bengali", nativeName: "বাংলা" },
  { code: "ta", name: "Tamil", nativeName: "தமிழ்" },
  { code: "te", name: "Telugu", nativeName: "తెలుగు" },
  { code: "kn", name: "Kannada", nativeName: "ಕನ್ನಡ" },
  { code: "gu", name: "Gujarati", nativeName: "ગુજરાતી" },
  { code: "ml", name: "Malayalam", nativeName: "മലയാളം" },
  { code: "pa", name: "Punjabi", nativeName: "ਪੰਜਾਬੀ" },
  { code: "or", name: "Odia", nativeName: "ଓଡ଼ିଆ" },
  { code: "ur", name: "Urdu", nativeName: "اردو" }
];
const LANGUAGE_CODES = SUPPORTED_LANGUAGES.map((language) => language.code);
const DEFAULT_LANGUAGE = "en";

function languageName(code) {
  return SUPPORTED_LANGUAGES.find((language) => language.code === code)?.name ?? "English";
}

export {
  ALLOWED_AVATAR_MIME_TYPES,
  ALLOWED_REPORT_MIME_TYPES,
  APP_NAME,
  DEFAULT_LANGUAGE,
  FREE_CHAT_PROMPT_LIMIT,
  GENDERS,
  LAB_PARTNER_TIERS,
  LANGUAGE_CODES,
  MAX_AVATAR_DATA_URL_LENGTH,
  MAX_REPORT_SIZE_BYTES,
  MIN_USEFUL_REPORT_SIZE_BYTES,
  SUBSCRIPTION_PLANS,
  SUPPORTED_LANGUAGES,
  USER_ROLES,
  languageName
};
