import { z } from "zod";

import { AppError } from "../lib/app-error.js";
import { encryptPii } from "../lib/pii-crypto.js";
import { toPublicUser, UserModel } from "../models/User.js";
import {
  ALLOWED_AVATAR_MIME_TYPES,
  LANGUAGE_CODES,
  MAX_AVATAR_DATA_URL_LENGTH,
  SUBSCRIPTION_PLANS
} from "../shared/index.js";

// Profile pictures arrive as a base64 data URL that the browser has already
// resized. Restricting the media type here keeps SVG — and the script it can
// carry — out of a field that is rendered straight back into an <img>.
const avatarDataUrlSchema = z
  .string()
  .max(MAX_AVATAR_DATA_URL_LENGTH, "The profile picture is too large.")
  .refine((value) => {
    const match = /^data:([a-z0-9.+/-]+);base64,([A-Za-z0-9+/=]+)$/i.exec(value);
    return Boolean(match) && ALLOWED_AVATAR_MIME_TYPES.includes(match[1].toLowerCase());
  }, "The profile picture must be a base64 JPEG, PNG, or WebP data URL.");

const profileUpdateSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    email: z.string().trim().email().max(254).nullable().optional(),
    age: z.number().int().min(0).max(125).optional(),
    gender: z.enum(["male", "female", "other"]).optional(),
    language: z.enum(LANGUAGE_CODES).optional(),
    avatarDataUrl: avatarDataUrlSchema.nullable().optional(),
    consentGiven: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one profile field is required.",
  });

const subscriptionSchema = z
  .object({
    plan: z.enum(SUBSCRIPTION_PLANS),
  })
  .strict();

export async function getCurrentUser(request, response) {
  const user = await findCurrentUser(request.auth.userId);
  response.json({ user: toPublicUser(user) });
}

export async function updateCurrentUser(request, response) {
  const changes = profileUpdateSchema.parse(request.body);
  const user = await findCurrentUser(request.auth.userId);

  if (changes.name !== undefined) user.nameEncrypted = encryptPii(changes.name);
  if (changes.email !== undefined) {
    user.emailEncrypted = changes.email ? encryptPii(changes.email.toLowerCase()) : null;
  }
  if (changes.age !== undefined) user.age = changes.age;
  if (changes.gender !== undefined) user.gender = changes.gender;
  if (changes.language !== undefined) user.language = changes.language;
  if (changes.avatarDataUrl !== undefined) user.avatarDataUrl = changes.avatarDataUrl;

  if (changes.consentGiven !== undefined) {
    if (changes.consentGiven && !user.consentGiven) {
      user.consentTimestamp = new Date();
      user.consentSource = "patient";
      user.consentNoticeVersion = "direct-v1";
    }
    if (!changes.consentGiven) {
      user.consentTimestamp = null;
      user.consentSource = null;
      user.consentNoticeVersion = null;
    }
    user.consentGiven = changes.consentGiven;
  }

  await user.save();
  response.json({ user: toPublicUser(user) });
}

// Plan changes are recorded directly for now. A payment gateway will sit in
// front of this once billing goes live; the shape of the response will not change.
export async function updateSubscription(request, response) {
  const { plan } = subscriptionSchema.parse(request.body);
  const user = await findCurrentUser(request.auth.userId);

  user.subscriptionPlan = plan;
  if (plan !== "free") {
    // Upgrading clears the freemium counter so a downgrade later starts fresh.
    user.chatPromptsUsed = 0;
  }
  await user.save();

  response.json({ user: toPublicUser(user) });
}

async function findCurrentUser(userId) {
  const user = await UserModel.findById(userId).select(
    "+phoneEncrypted +nameEncrypted +emailEncrypted +avatarDataUrl",
  );

  if (!user) {
    throw new AppError(404, "USER_NOT_FOUND", "The user account was not found.");
  }

  return user;
}
