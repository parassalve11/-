import "dotenv/config";
import mongoose from "mongoose";
import { createApp } from "./app.js";
import { assertRuntimeConfiguration, env } from "./config/env.js";
import { startReminderCron } from "./services/reminders.js";
import { startWebhookDeliveryCron } from "./services/lims-webhooks.js";
async function startServer() {
  assertRuntimeConfiguration();
  await mongoose.connect(env.MONGODB_URI, {
    autoIndex: env.NODE_ENV !== "production"
  });
  const app = createApp();
  const server = app.listen(env.PORT, "0.0.0.0", () => {
    console.info(`Swasthya API listening on http://localhost:${env.PORT}`);
  });
  const reminderTask = startReminderCron();
  const webhookTask = startWebhookDeliveryCron();
  const shutdown = async () => {
    reminderTask?.stop();
    webhookTask?.stop();
    server.close();
    const { stopOcrService } = await import("./services/ocr.js");
    await stopOcrService();
    await mongoose.disconnect();
  };
  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);
}
startServer().catch((error) => {
  // Startup failures are configuration or connectivity problems, and the messages
  // name variables rather than carrying their values, so they are safe to log.
  // Without the message a failed deploy only reports `{ name: 'Error' }`.
  console.error("Swasthya API failed to start", {
    name: error instanceof Error ? error.name : "UnknownError",
    message: error instanceof Error ? error.message : String(error)
  });
  process.exitCode = 1;
});
