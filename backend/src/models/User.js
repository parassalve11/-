import { Schema, model } from "mongoose";
import { decryptPii } from "../lib/pii-crypto.js";
import { maskPhone } from "../lib/phone.js";
const userSchema = new Schema(
  {
    phoneEncrypted: { type: String, required: true, select: false },
    phoneHash: { type: String, required: true, unique: true, index: true, select: false },
    nameEncrypted: { type: String, default: null, select: false },
    emailEncrypted: { type: String, default: null, select: false },
    age: { type: Number, min: 0, max: 125, default: null },
    gender: { type: String, enum: ["male", "female", "other"], default: null },
    role: {
      type: String,
      enum: ["patient", "admin", "lab_partner"],
      default: "patient",
      required: true
    },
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
function toPublicUser(user) {
  if (!user.phoneEncrypted) {
    throw new Error("phoneEncrypted must be selected before serializing a user");
  }
  return {
    id: user.id,
    phoneMasked: maskPhone(decryptPii(user.phoneEncrypted)),
    name: user.nameEncrypted ? decryptPii(user.nameEncrypted) : null,
    email: user.emailEncrypted ? decryptPii(user.emailEncrypted) : null,
    age: user.age ?? null,
    gender: user.gender ?? null,
    role: user.role,
    consentGiven: user.consentGiven,
    consentTimestamp: user.consentTimestamp?.toISOString() ?? null,
    createdAt: user.createdAt.toISOString()
  };
}
export {
  UserModel,
  toPublicUser
};
