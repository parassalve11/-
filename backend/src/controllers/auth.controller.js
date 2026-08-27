import { z } from "zod";

import { AppError } from "../lib/app-error.js";
import { withDeadline } from "../lib/deadline.js";
import { signAccessToken } from "../lib/jwt.js";
import { createBlindIndex, encryptPii } from "../lib/pii-crypto.js";
import { normalizePhone } from "../lib/phone.js";
import { toPublicUser, UserModel } from "../models/User.js";
import { getOtpService } from "../services/otp.js";

const phoneSchema = z.object({
  phone: z.string().min(8).max(20),
});

const verifySchema = phoneSchema.extend({
  otp: z.string().regex(/^\d{4,10}$/),
});

export async function sendOtp(request, response) {
  const { phone: phoneInput } = phoneSchema.parse(request.body);
  const phone = normalizePhone(phoneInput);

  await withDeadline(getOtpService().send(phone), {
    code: "OTP_SEND_TIMEOUT",
    message: "The verification code is taking too long to send. Please try again.",
  });

  response.status(202).json({
    message: "If the number can receive verification messages, an OTP has been sent.",
  });
}

export async function verifyOtp(request, response) {
  const { phone: phoneInput, otp } = verifySchema.parse(request.body);
  const phone = normalizePhone(phoneInput);
  const phoneHash = createBlindIndex(phone);

  // The provider round trip dominates this request. Looking the account up at
  // the same time — rather than after approval — keeps the whole verify step
  // inside the 1-3 second budget, since the lookup is an indexed read that
  // reveals nothing on its own.
  const [approved, existingUser] = await Promise.all([
    withDeadline(getOtpService().verify(phone, otp), {
      code: "OTP_VERIFY_TIMEOUT",
      message: "The verification service is taking too long to respond. Please try again.",
    }),
    UserModel.findOne({ phoneHash }).select(
      "+phoneEncrypted +phoneHash +nameEncrypted +emailEncrypted +avatarDataUrl",
    ),
  ]);

  if (!approved) {
    throw new AppError(401, "INVALID_OTP", "The verification code is invalid or expired.");
  }

  const user =
    existingUser ??
    (await UserModel.create({
      phoneEncrypted: encryptPii(phone),
      phoneHash,
    }));

  const token = await signAccessToken({ userId: user.id, role: user.role });
  const publicUser = toPublicUser(user);

  response.json({
    token,
    user: publicUser,
    needsOnboarding: !publicUser.name || !publicUser.consentGiven,
  });
}
