import { Schema, model } from "mongoose";
import { decryptPii } from "../lib/pii-crypto.js";
import { maskPhone } from "../lib/phone.js";
import {
  DEFAULT_LANGUAGE,
  FREE_CHAT_PROMPT_LIMIT,
  LANGUAGE_CODES,
  MAX_AVATAR_DATA_URL_LENGTH,
  SUBSCRIPTION_PLANS
} from "../shared/index.js";
const userSchema = new Schema(
  {
    phoneEncrypted: { type: String, required: true, select: false },
    phoneHash: { type: String, required: true, unique: true, index: true, select: false },
    nameEncrypted: { type: String, default: null, select: false },
    emailEncrypted: { type: String, default: null, select: false },
    // Profile pictures are resized in the browser and kept inline as a data URL.
    // They never leave the record, so no separate object-store key is needed.
    avatarDataUrl: {
      type: String,
      default: null,
      maxlength: MAX_AVATAR_DATA_URL_LENGTH,
      select: false
    },
    age: { type: Number, min: 0, max: 125, default: null },
    gender: { type: String, enum: ["male", "female", "other"], default: null },
    language: {
      type: String,
      enum: LANGUAGE_CODES,
      default: DEFAULT_LANGUAGE,
      required: true
    },
    role: {
      type: String,
      enum: ["patient", "admin", "lab_partner"],
      default: "patient",
      required: true
    },
    subscriptionPlan: {
      type: String,
      enum: SUBSCRIPTION_PLANS,
      default: "free",
      required: true
    },
    // Freemium counter for the AI assistant. Patients sponsored by a lab partner
    // seat are unmetered, which `chatQuotaFor` below resolves.
    chatPromptsUsed: { type: Number, default: 0, required: true, min: 0 },
    consentGiven: { type: Boolean, default: false, required: true },
    consentTimestamp: { type: Date, default: null },
    consentSource: {
      type: String,
      enum: ["patient", "lims_partner"],
      default: null
    },
    consentNoticeVersion: { type: String, default: null, maxlength: 50 },
    labPartnerId: { type: Schema.Types.ObjectId, ref: "LabPartner", default: null }
  },
  {
    timestamps: true,
    versionKey: false
  }
);
const UserModel = model("User", userSchema);

// A patient on a paid plan, or one whose seat a lab partner has paid for, gets
// unmetered assistant access; everybody else shares the free prompt allowance.
function chatQuotaFor(user) {
  const unlimited = user.subscriptionPlan !== "free" || Boolean(user.labPartnerId);
  const used = user.chatPromptsUsed ?? 0;
  return {
    plan: user.subscriptionPlan,
    unlimited,
    used,
    limit: unlimited ? null : FREE_CHAT_PROMPT_LIMIT,
    remaining: unlimited ? null : Math.max(0, FREE_CHAT_PROMPT_LIMIT - used),
    sponsoredByLab: Boolean(user.labPartnerId)
  };
}

function toPublicUser(user) {
  if (!user.phoneEncrypted) {
    throw new Error("phoneEncrypted must be selected before serializing a user");
  }
  return {
    id: user.id,
    phoneMasked: maskPhone(decryptPii(user.phoneEncrypted)),
    name: user.nameEncrypted ? decryptPii(user.nameEncrypted) : null,
    email: user.emailEncrypted ? decryptPii(user.emailEncrypted) : null,
    avatarDataUrl: user.avatarDataUrl ?? null,
    age: user.age ?? null,
    gender: user.gender ?? null,
    language: user.language ?? DEFAULT_LANGUAGE,
    role: user.role,
    subscriptionPlan: user.subscriptionPlan,
    chatQuota: chatQuotaFor(user),
    consentGiven: user.consentGiven,
    consentTimestamp: user.consentTimestamp?.toISOString() ?? null,
    createdAt: user.createdAt.toISOString()
  };
}
export {
  UserModel,
  chatQuotaFor,
  toPublicUser
};
