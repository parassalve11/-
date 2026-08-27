import "dotenv/config";
import mongoose from "mongoose";
import { env } from "../src/config/env.js";
import { createBlindIndex } from "../src/lib/pii-crypto.js";
import { normalizePhone } from "../src/lib/phone.js";
import { toPublicUser, UserModel } from "../src/models/User.js";

// Grants or revokes the admin role for an existing account.
//
// Roles are deliberately not settable through the API — an endpoint that could
// hand out admin is an endpoint that can be abused — so this script is the only
// way in. The account must already exist, which means signing in once with the
// phone number first.
//
//   ADMIN_PHONE=+919812345678 npm run admin:promote
//   ADMIN_PHONE=+919812345678 ADMIN_ROLE=patient npm run admin:promote
async function promoteAdmin() {
  const phoneInput = process.env.ADMIN_PHONE?.trim();
  const role = process.env.ADMIN_ROLE?.trim() || "admin";

  if (!phoneInput) {
    throw new Error("ADMIN_PHONE is required, for example ADMIN_PHONE=+919812345678");
  }
  if (!["admin", "patient"].includes(role)) {
    throw new Error("ADMIN_ROLE must be either admin or patient");
  }

  const phone = normalizePhone(phoneInput);
  await mongoose.connect(env.MONGODB_URI);

  const user = await UserModel.findOne({ phoneHash: createBlindIndex(phone) }).select(
    "+phoneEncrypted +phoneHash +nameEncrypted +emailEncrypted +avatarDataUrl",
  );

  if (!user) {
    throw new Error(
      `No account exists for ${phone}. Sign in through the app once with that number, then run this again.`,
    );
  }

  const previousRole = user.role;
  user.role = role;
  await user.save();

  console.log(
    JSON.stringify(
      {
        user: toPublicUser(user),
        previousRole,
        newRole: role,
        message:
          "Sign out and sign in again. The existing session token still carries the old role and will be rejected until you do.",
      },
      null,
      2,
    ),
  );
}

promoteAdmin()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : "Role change failed");
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
