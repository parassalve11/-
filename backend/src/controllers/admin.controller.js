import { z } from "zod";

import {
  adminReportsToCsv,
  countAdminReports,
  getAdminAnalytics,
  getAdminReportRows,
} from "../services/admin-reports.js";

const optionalDate = z
  .string()
  .date()
  .optional()
  .transform((value) => (value ? new Date(`${value}T00:00:00.000Z`) : undefined));

const reportQuerySchema = z.object({
  reportType: z.string().trim().max(100).optional(),
  processingStatus: z.enum(["uploaded", "processing", "completed", "failed"]).optional(),
  aiStatus: z.enum(["Normal", "Borderline", "Critical"]).optional(),
  critical: z
    .enum(["true", "false"])
    .optional()
    .transform((value) => (value === undefined ? undefined : value === "true")),
  from: optionalDate,
  to: optionalDate,
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

const exportQuerySchema = reportQuerySchema.omit({ page: true, pageSize: true });

function toFilter(query) {
  const to = query.to ? new Date(query.to) : undefined;
  if (to) to.setUTCHours(23, 59, 59, 999);

  return {
    reportType: query.reportType,
    processingStatus: query.processingStatus,
    aiStatus: query.aiStatus,
    critical: query.critical,
    from: query.from,
    to,
  };
}

export async function getAnalytics(_request, response) {
  response.json({ analytics: await getAdminAnalytics() });
}

export async function getReports(request, response) {
  const query = reportQuerySchema.parse(request.query);
  const filter = toFilter(query);
  const skip = (query.page - 1) * query.pageSize;
  const [reports, totalItems] = await Promise.all([
    getAdminReportRows(filter, { skip, limit: query.pageSize }),
    countAdminReports(filter),
  ]);

  response.json({
    reports,
    pagination: {
      page: query.page,
      pageSize: query.pageSize,
      totalItems,
      totalPages: Math.ceil(totalItems / query.pageSize),
    },
  });
}

export async function exportReportsCsv(request, response) {
  const query = exportQuerySchema.parse(request.query);
  const reports = await getAdminReportRows(toFilter(query), { limit: 10_000 });
  const timestamp = new Date().toISOString().slice(0, 10);

  response
    .type("text/csv")
    .header("Content-Disposition", `attachment; filename="swasthya-reports-${timestamp}.csv"`)
    .send(`\uFEFF${adminReportsToCsv(reports)}`);
}
