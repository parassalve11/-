import { Router } from "express";

import { sendOtp, verifyOtp } from "../controllers/auth.controller.js";

export const authRouter = Router();

authRouter.post("/send-otp", sendOtp);
authRouter.post("/verify-otp", verifyOtp);
