import { Router } from "express";

import {
  getCurrentUser,
  updateCurrentUser,
  updateSubscription,
} from "../controllers/user.controller.js";
import { requireAuth } from "../middleware/auth.js";

export const usersRouter = Router();

usersRouter.use(requireAuth);
usersRouter.get("/me", getCurrentUser);
usersRouter.patch("/me", updateCurrentUser);
usersRouter.post("/me/subscription", updateSubscription);
