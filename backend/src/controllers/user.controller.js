import { z } from "zod";

import { AppError } from "../lib/app-error.js";
import { encryptPii } from "../lib/pii-crypto.js";
import { toPublicUser, UserModel } from "../models/User.js";

const profileUpdateSchema = z
  .object({
    name: z.string().trim().min(2).max(100).optional(),
    email: z.string().trim().email().max(254).nullable().optional(),
    age: z.number().int().min(0).max(125).optional(),
    gender: z.enum(["male", "female", "other"]).optional(),
    consentGiven: z.boolean().optional(),
  })
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: "At least one profile field is required.",
  });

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

async function findCurrentUser(userId) {
  const user = await UserModel.findById(userId).select(
    "+phoneEncrypted +nameEncrypted +emailEncrypted",
  );

  if (!user) {
    throw new AppError(404, "USER_NOT_FOUND", "The user account was not found.");
  }

  return user;
}
