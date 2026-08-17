import { timingSafeEqual } from "node:crypto";

import { env } from "../config/env.js";
import { AppError } from "../lib/app-error.js";
import { runDueReminders } from "../services/reminders.js";

function secretMatches(provided) {
  if (!env.CRON_SECRET || !provided) return false;
  const expected = Buffer.from(env.CRON_SECRET);
  const received = Buffer.from(provided);
  return expected.length === received.length && timingSafeEqual(expected, received);
}

export async function runReminderCron(request, response) {
  if (!secretMatches(request.header("x-cron-secret"))) {
    throw new AppError(401, "INVALID_CRON_SECRET", "The cron request is not authorized.");
  }

  response.json(await runDueReminders());
}
