import { Router } from "express";

import { runReminderCron } from "../controllers/internal.controller.js";

export const internalRouter = Router();

internalRouter.post("/reminder-cron", runReminderCron);
