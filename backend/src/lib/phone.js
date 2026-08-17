import { parsePhoneNumberFromString } from "libphonenumber-js";
import { AppError } from "./app-error.js";
function normalizePhone(phoneInput) {
  const parsedPhone = parsePhoneNumberFromString(phoneInput.trim(), "IN");
  if (!parsedPhone?.isValid()) {
    throw new AppError(400, "INVALID_PHONE", "Enter a valid phone number including country code.");
  }
  return parsedPhone.number;
}
function maskPhone(phone) {
  const visibleDigits = phone.slice(-4);
  return `${phone.slice(0, Math.min(3, phone.length - 4))}${"\u2022".repeat(
    Math.max(0, phone.length - visibleDigits.length - Math.min(3, phone.length - 4))
  )}${visibleDigits}`;
}
export {
  maskPhone,
  normalizePhone
};
