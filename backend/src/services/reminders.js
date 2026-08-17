import cron from "node-cron";
import { env } from "../config/env.js";
import { ReportModel } from "../models/Report.js";
import { sendFollowUpReminder } from "./notifications.js";
async function runDueReminders(now = /* @__PURE__ */ new Date()) {
  const dueBy = new Date(now);
  dueBy.setUTCDate(dueBy.getUTCDate() + 3);
  const dueReports = await ReportModel.find({
    nextFollowUpDate: { $ne: null, $lte: dueBy },
    reminderSent: false,
    aiStatus: { $in: ["Borderline", "Critical"] },
    processingStatus: "completed"
  }).select("_id").limit(500);
  let sent = 0;
  let failed = 0;
  for (const report of dueReports) {
    const delivered = await sendFollowUpReminder(report.id);
    if (delivered) {
      await ReportModel.updateOne(
        { _id: report._id, reminderSent: false },
        { $set: { reminderSent: true } }
      );
      sent += 1;
    } else {
      failed += 1;
    }
  }
  return { scanned: dueReports.length, sent, failed };
}
let reminderTask = null;
function startReminderCron() {
  if (!env.REMINDER_CRON_ENABLED || reminderTask) {
    return reminderTask;
  }
  reminderTask = cron.schedule(
    env.REMINDER_CRON_SCHEDULE,
    () => {
      void runDueReminders().catch(() => {
        console.error("Reminder cron run failed");
      });
    },
    { timezone: "Asia/Kolkata" }
  );
  return reminderTask;
}
export {
  runDueReminders,
  startReminderCron
};
