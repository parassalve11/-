import { Router } from "express";

import { postChat } from "../controllers/chat.controller.js";
import { requireAuth, requireConsent, requireRole } from "../middleware/auth.js";

export const chatRouter = Router();

chatRouter.use(requireAuth, requireRole("patient"), requireConsent);
chatRouter.post("/", postChat);
