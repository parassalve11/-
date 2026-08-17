import twilio from "twilio";
import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
class TwilioVerifyService {
  client;
  constructor() {
    const hasApiKey = Boolean(env.TWILIO_API_KEY_SID && env.TWILIO_API_KEY_SECRET);
    const hasAuthToken = Boolean(env.TWILIO_AUTH_TOKEN);

    if (!env.TWILIO_ACCOUNT_SID || !env.TWILIO_VERIFY_SERVICE_SID || (!hasApiKey && !hasAuthToken)) {
      throw new AppError(
        503,
        "OTP_PROVIDER_NOT_CONFIGURED",
        "OTP delivery is not configured. Add the Twilio Account SID, Verify Service SID, and either an API key or Auth Token."
      );
    }

    this.client = hasApiKey
      ? twilio(env.TWILIO_API_KEY_SID, env.TWILIO_API_KEY_SECRET, {
          accountSid: env.TWILIO_ACCOUNT_SID,
        })
      : twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN);
  }
  async send(phone) {
    try {
      await this.client.verify.v2
        .services(env.TWILIO_VERIFY_SERVICE_SID)
        .verifications.create({ to: phone, channel: "sms" });
    } catch (error) {
      console.error("Twilio Verify send failed", {
        code: error?.code,
        status: error?.status,
      });
      throw new AppError(
        502,
        "OTP_SEND_FAILED",
        "The verification code could not be sent. Please try again."
      );
    }
  }
  async verify(phone, code) {
    try {
      const result = await this.client.verify.v2
        .services(env.TWILIO_VERIFY_SERVICE_SID)
        .verificationChecks.create({ to: phone, code });
      return result.status === "approved";
    } catch (error) {
      if (error?.status === 404 || error?.code === 20404) {
        return false;
      }
      console.error("Twilio Verify check failed", {
        code: error?.code,
        status: error?.status,
      });
      throw new AppError(
        502,
        "OTP_VERIFICATION_FAILED",
        "The verification service could not check the code. Please try again."
      );
    }
  }
}
class DevelopmentOtpService {
  async send(_phone) {
    console.info("Development OTP requested. Use 123456.");
  }
  async verify(_phone, code) {
    return code === "123456";
  }
}
let otpService;
function getOtpService() {
  if (otpService) {
    return otpService;
  }
  if (env.OTP_PROVIDER === "mock") {
    if (env.NODE_ENV === "production") {
      throw new Error("The mock OTP provider cannot run in production");
    }
    otpService = new DevelopmentOtpService();
  } else {
    otpService = new TwilioVerifyService();
  }
  return otpService;
}
export {
  getOtpService
};
