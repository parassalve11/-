import { MEDICAL_DISCLAIMER } from "./shared/index.js";
import cors from "cors";
import express from "express";
import { isAllowedOrigin } from "./config/env.js";
import { errorHandler, notFoundHandler } from "./middleware/error-handler.js";
import { serverTiming } from "./middleware/timing.js";
import { adminRouter } from "./routes/admin.js";
import { authRouter } from "./routes/auth.js";
import { chatRouter } from "./routes/chat.js";
import { internalRouter } from "./routes/internal.js";
import { limsRouter } from "./routes/lims.js";
import { reportsRouter } from "./routes/reports.js";
import { usersRouter } from "./routes/users.js";
function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.use(serverTiming);
  app.use(
    cors({
      origin(origin, callback) {
        // Requests with no Origin header (health checks, curl, server-to-server)
        // are not governed by the browser's same-origin policy, so let them pass.
        if (!origin) {
          callback(null, true);
          return;
        }
        callback(null, isAllowedOrigin(origin));
      },
      credentials: true
    })
  );
  app.use(express.json({ limit: "1mb" }));
  app.get("/api/health", (_request, response) => {
    response.status(200).json({
      status: "ok",
      service: "swasthya-api",
      disclaimer: MEDICAL_DISCLAIMER
    });
  });
  app.use("/api/auth", authRouter);
  app.use("/api/users", usersRouter);
  app.use("/api/reports", reportsRouter);
  app.use("/api/chat", chatRouter);
  app.use("/api/admin", adminRouter);
  app.use("/api/lims/v1", limsRouter);
  app.use("/api/webhooks", internalRouter);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
export {
  createApp
};
