import { z } from "zod";

import { AppError } from "../lib/app-error.js";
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

  await getOtpService().send(phone);

  response.status(202).json({
    message: "If the number can receive verification messages, an OTP has been sent.",
  });
}

export async function verifyOtp(request, response) {
  const { phone: phoneInput, otp } = verifySchema.parse(request.body);
  const phone = normalizePhone(phoneInput);
  const approved = await getOtpService().verify(phone, otp);

  if (!approved) {
    throw new AppError(401, "INVALID_OTP", "The verification code is invalid or expired.");
  }

  const phoneHash = createBlindIndex(phone);
  let user = await UserModel.findOne({ phoneHash }).select(
    "+phoneEncrypted +phoneHash +nameEncrypted +emailEncrypted",
  );

  if (!user) {
    user = await UserModel.create({
      phoneEncrypted: encryptPii(phone),
      phoneHash,
    });
  }

  const token = await signAccessToken({ userId: user.id, role: user.role });
  const publicUser = toPublicUser(user);

  response.json({
    token,
    user: publicUser,
    needsOnboarding: !publicUser.name || !publicUser.consentGiven,
  });
}
