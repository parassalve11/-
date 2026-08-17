import { Router } from "express";

import { getReport, listReports, uploadReport } from "../controllers/report.controller.js";
import { requireAuth, requireConsent, requireRole } from "../middleware/auth.js";
import { reportUpload } from "../middleware/report-upload.js";

export const reportsRouter = Router();

reportsRouter.use(requireAuth, requireRole("patient", "admin"));
reportsRouter.post("/upload", requireConsent, reportUpload.single("file"), uploadReport);
reportsRouter.get("/", listReports);
reportsRouter.get("/:id", getReport);
