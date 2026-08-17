import { Router } from "express";

import { getCurrentUser, updateCurrentUser } from "../controllers/user.controller.js";
import { requireAuth } from "../middleware/auth.js";

export const usersRouter = Router();

usersRouter.use(requireAuth);
usersRouter.get("/me", getCurrentUser);
usersRouter.patch("/me", updateCurrentUser);
