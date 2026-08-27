import { Router } from "express";

import {
  getLimsOpenApi,
  getLimsReportStatus,
  getLimsSubscription,
  submitLimsReport,
} from "../controllers/lims.controller.js";
import { requireLimsApiKey } from "../middleware/lims-auth.js";
import { limsReportUpload } from "../middleware/report-upload.js";

export const limsRouter = Router();

limsRouter.get("/openapi.yaml", getLimsOpenApi);
limsRouter.use((_request, response, next) => {
  response.setHeader("Cache-Control", "no-store");
  response.setHeader("Pragma", "no-cache");
  next();
});
limsRouter.use(requireLimsApiKey);
limsRouter.get("/subscription", getLimsSubscription);
limsRouter.post("/reports", limsReportUpload.single("file"), submitLimsReport);
limsRouter.get("/reports/:id/status", getLimsReportStatus);
