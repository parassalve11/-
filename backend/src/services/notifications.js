import nodemailer from "nodemailer";
import twilio from "twilio";
import { env } from "../config/env.js";
import { decryptPii } from "../lib/pii-crypto.js";
import { ReportModel } from "../models/Report.js";
import { UserModel } from "../models/User.js";
import { createAuditEvent } from "./audit.js";
class ProviderNotificationGateway {
  twilioClient = env.NOTIFICATION_PROVIDER === "twilio" && env.TWILIO_ACCOUNT_SID && env.TWILIO_AUTH_TOKEN ? twilio(env.TWILIO_ACCOUNT_SID, env.TWILIO_AUTH_TOKEN) : null;
  mailTransport = env.EMAIL_PROVIDER === "smtp" && env.SMTP_HOST ? nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    secure: env.SMTP_SECURE,
    ...env.SMTP_USER && env.SMTP_PASSWORD ? { auth: { user: env.SMTP_USER, pass: env.SMTP_PASSWORD } } : {}
  }) : null;
  async sendSms(phone, message) {
    if (env.NOTIFICATION_PROVIDER === "mock") {
      if (env.NODE_ENV === "production") throw new Error("Mock SMS is disabled in production");
      return;
    }
    if (!this.twilioClient || !env.TWILIO_PHONE_NUMBER) {
      throw new Error("Twilio messaging is not configured");
    }
    await this.twilioClient.messages.create({
      to: phone,
      from: env.TWILIO_PHONE_NUMBER,
      body: message
    });
  }
  async sendEmail(email, subject, message) {
    if (env.EMAIL_PROVIDER === "mock") {
      if (env.NODE_ENV === "production") throw new Error("Mock email is disabled in production");
      return;
    }
    if (!this.mailTransport || !env.EMAIL_FROM) {
      throw new Error("SMTP email is not configured");
    }
    await this.mailTransport.sendMail({
      from: env.EMAIL_FROM,
      to: email,
      subject,
      text: message
    });
  }
}
let notificationGateway = new ProviderNotificationGateway();
function setNotificationGatewayForTests(gateway) {
  if (env.NODE_ENV !== "test") throw new Error("Notification gateway injection is test-only");
  notificationGateway = gateway;
}
async function notifyReportOwner(reportId, kind) {
  const report = await ReportModel.findById(reportId).select(
    "_id userId nextFollowUpDate aiStatus"
  );
  if (!report) return false;
  const user = await UserModel.findById(report.userId).select("+phoneEncrypted +emailEncrypted");
  if (!user?.phoneEncrypted) return false;
  const isCritical = kind === "critical";
  const subject = isCritical ? "Urgent: review your Swasthya report" : "Your follow-up test is due soon";
  const message = isCritical ? "Swasthya detected a potentially critical result. Seek immediate medical attention and have the original report reviewed by a certified medical practitioner." : `Your Swasthya follow-up test is due${report.nextFollowUpDate ? ` around ${report.nextFollowUpDate.toISOString().slice(0, 10)}` : " soon"}. Please arrange it with a certified medical practitioner.`;
  const channelResults = {};
  try {
    await notificationGateway.sendSms(decryptPii(user.phoneEncrypted), message);
    channelResults.sms = "sent";
  } catch {
    channelResults.sms = "failed";
  }
  if (user.emailEncrypted) {
    try {
      await notificationGateway.sendEmail(decryptPii(user.emailEncrypted), subject, message);
      channelResults.email = "sent";
    } catch {
      channelResults.email = "failed";
    }
  }
  const delivered = Object.values(channelResults).includes("sent");
  await createAuditEvent({
    reportId,
    action: isCritical ? "CRITICAL_NOTIFICATION" : "FOLLOW_UP_REMINDER",
    requestInput: kind,
    provider: "notification-service",
    outcome: delivered ? "success" : "failure",
    responseSnapshot: { channels: channelResults }
  });
  return delivered;
}
function sendCriticalAlert(reportId) {
  return notifyReportOwner(reportId, "critical");
}
function sendFollowUpReminder(reportId) {
  return notifyReportOwner(reportId, "reminder");
}
export {
  sendCriticalAlert,
  sendFollowUpReminder,
  setNotificationGatewayForTests
};
