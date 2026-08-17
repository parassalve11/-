import { ReportModel } from "../models/Report.js";
import { toPublicUser, UserModel } from "../models/User.js";
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function buildReportFilter(input) {
  const filter = {};
  if (input.reportType) {
    filter.reportType = {
      $regex: escapeRegExp(input.reportType),
      $options: "i"
    };
  }
  if (input.processingStatus) filter.processingStatus = input.processingStatus;
  if (input.aiStatus) filter.aiStatus = input.aiStatus;
  if (input.critical !== void 0) filter.hasCriticalValues = input.critical;
  if (input.from || input.to) {
    filter.createdAt = {
      ...input.from ? { $gte: input.from } : {},
      ...input.to ? { $lte: input.to } : {}
    };
  }
  return filter;
}
async function getAdminAnalytics() {
  const [result] = await ReportModel.aggregate([
    {
      $facet: {
        summary: [
          {
            $group: {
              _id: null,
              totalReports: { $sum: 1 },
              completedReports: {
                $sum: { $cond: [{ $eq: ["$processingStatus", "completed"] }, 1, 0] }
              },
              criticalReports: {
                $sum: { $cond: ["$hasCriticalValues", 1, 0] }
              },
              patients: { $addToSet: "$userId" }
            }
          },
          {
            $project: {
              _id: 0,
              totalReports: 1,
              completedReports: 1,
              criticalReports: 1,
              uniquePatients: { $size: "$patients" }
            }
          }
        ],
        byReportType: [
          { $group: { _id: { $ifNull: ["$reportType", "Unclassified"] }, count: { $sum: 1 } } },
          { $sort: { count: -1, _id: 1 } },
          { $limit: 12 }
        ],
        byMonth: [
          {
            $group: {
              _id: { $dateToString: { format: "%Y-%m", date: "$createdAt" } },
              count: { $sum: 1 },
              criticalCount: { $sum: { $cond: ["$hasCriticalValues", 1, 0] } }
            }
          },
          { $sort: { _id: -1 } },
          { $limit: 24 },
          { $sort: { _id: 1 } }
        ],
        byStatus: [
          {
            $group: {
              _id: { $ifNull: ["$aiStatus", "Pending"] },
              count: { $sum: 1 }
            }
          },
          { $sort: { count: -1 } }
        ]
      }
    }
  ]);
  const summary = result?.summary[0] ?? {
    totalReports: 0,
    completedReports: 0,
    criticalReports: 0,
    uniquePatients: 0
  };
  return {
    summary,
    byReportType: result?.byReportType.map((item) => ({
      reportType: item._id ?? "Unclassified",
      count: item.count
    })) ?? [],
    byMonth: result?.byMonth.map((item) => ({
      month: item._id,
      count: item.count,
      criticalCount: item.criticalCount
    })) ?? [],
    byStatus: result?.byStatus.map((item) => ({
      status: item._id ?? "Pending",
      count: item.count
    })) ?? []
  };
}
async function getAdminReportRows(input, options) {
  const reports = await ReportModel.find(buildReportFilter(input)).sort({ createdAt: -1 }).skip(options.skip ?? 0).limit(options.limit);
  const patientIds = [...new Set(reports.map((report) => String(report.userId)))];
  const patients = await UserModel.find({ _id: { $in: patientIds } }).select(
    "+phoneEncrypted +nameEncrypted"
  );
  const patientById = new Map(patients.map((patient) => [patient.id, toPublicUser(patient)]));
  return reports.map((report) => toAdminReportListItem(report, patientById));
}
function toAdminReportListItem(report, patientById) {
  const patient = patientById.get(String(report.userId));
  return {
    id: report.id,
    patient: {
      id: String(report.userId),
      name: patient?.name ?? null,
      phoneMasked: patient?.phoneMasked ?? "Unavailable"
    },
    reportType: report.reportType ?? null,
    processingStatus: report.processingStatus,
    aiStatus: report.aiStatus ?? null,
    hasCriticalValues: report.hasCriticalValues,
    nextFollowUpDate: report.nextFollowUpDate?.toISOString() ?? null,
    createdAt: report.createdAt.toISOString()
  };
}
async function countAdminReports(input) {
  return ReportModel.countDocuments(buildReportFilter(input));
}
function escapeCsvCell(value) {
  const raw = value === null || value === void 0 ? "" : String(value);
  const formulaSafe = /^[\t\r=+\-@]/.test(raw.trimStart()) ? `	${raw}` : raw;
  return `"${formulaSafe.replaceAll('"', '""')}"`;
}
function adminReportsToCsv(reports) {
  const header = [
    "Report ID",
    "Patient ID",
    "Patient name",
    "Phone",
    "Report type",
    "AI status",
    "Processing status",
    "Critical",
    "Created at",
    "Follow-up date"
  ];
  const body = reports.map((report) => [
    report.id,
    report.patient.id,
    report.patient.name,
    report.patient.phoneMasked,
    report.reportType,
    report.aiStatus,
    report.processingStatus,
    report.hasCriticalValues,
    report.createdAt,
    report.nextFollowUpDate
  ]);
  return [header, ...body].map((row) => row.map(escapeCsvCell).join(",")).join("\r\n");
}
export {
  adminReportsToCsv,
  countAdminReports,
  escapeCsvCell,
  getAdminAnalytics,
  getAdminReportRows
};
