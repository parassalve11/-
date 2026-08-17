import { Router } from "express";

import {
  exportReportsCsv,
  getAnalytics,
  getReports,
} from "../controllers/admin.controller.js";
import { requireAuth, requireRole } from "../middleware/auth.js";

export const adminRouter = Router();

adminRouter.use((_request, response, next) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Pragma", "no-cache");
  next();
});
adminRouter.use(requireAuth, requireRole("admin"));
adminRouter.get("/analytics", getAnalytics);
adminRouter.get("/reports", getReports);
adminRouter.get("/reports.csv", exportReportsCsv);
