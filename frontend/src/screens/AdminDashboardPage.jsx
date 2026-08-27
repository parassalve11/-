import { useQuery } from "@tanstack/react-query";
import { BarChart3, Download, LogOut, TrendingUp, Users } from "lucide-react";
import { useState } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

import { PatientShell } from "../components/layout/PatientShell";
import { ScreenHeader } from "../components/ScreenHeader";
import { useAppDispatch } from "../hooks";
import { apiRequest, downloadApiFile } from "../lib/api";
import { signedOut } from "../store";

const colors = ["var(--color-chart-1)", "var(--color-chart-2)", "var(--color-chart-3)", "var(--color-chart-4)", "var(--color-chart-5)"];
const adminNavigation = [
  { id: "insights", label: "Insights", icon: BarChart3 },
  { id: "signout", label: "Sign out", icon: LogOut },
];

function AdminDashboardPage({ token }) {
  const dispatch = useAppDispatch();
  const [exportError, setExportError] = useState("");
  const [isExporting, setIsExporting] = useState(false);
  const analyticsQuery = useQuery({ queryKey: ["admin-analytics", token], queryFn: () => apiRequest("/admin/analytics", { token }) });
  const analytics = analyticsQuery.data?.analytics;
  const months = analytics?.byMonth ?? [];
  const latest = months.at(-1)?.count ?? 0;
  const previous = months.at(-2)?.count ?? 0;
  const growth = previous ? ((latest - previous) / previous) * 100 : 0;
  const categories = withPercentages(analytics?.byReportType ?? [], "reportType");
  const statuses = withPercentages(analytics?.byStatus ?? [], "status");

  async function exportReports() {
    setExportError(""); setIsExporting(true);
    try { await downloadApiFile("/admin/reports.csv", token); }
    catch (error) { setExportError(error instanceof Error ? error.message : "The CSV export failed."); }
    finally { setIsExporting(false); }
  }

  return <PatientShell activeView="insights" bottomNav navigationItems={adminNavigation} onNavigate={(view) => { if (view === "signout") dispatch(signedOut()); }} workspaceLabel="Operations">
    <ScreenHeader onBack={() => dispatch(signedOut())} subtitle="Swasthya AI operations · Pune" title="Lab insights" />
    <div className="space-y-4 px-5 md:px-8 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0 lg:px-10">
      {analyticsQuery.isError && <p className="rounded-2xl bg-destructive-soft p-4 text-[12px] text-destructive lg:col-span-2">Analytics could not be loaded.</p>}
      <div className="grid grid-cols-2 gap-3 lg:col-span-2"><StatCard icon={Users} label="Patients onboarded" loading={analyticsQuery.isLoading} value={analytics?.summary.uniquePatients ?? 0} /><StatCard icon={TrendingUp} label="Reports vs last month" loading={analyticsQuery.isLoading} success value={`${growth >= 0 ? "+" : ""}${growth.toFixed(1)}%`} /></div>

      <div className="rounded-3xl border border-border bg-card p-5 shadow-card lg:col-span-2 lg:p-6"><h2 className="text-[14px] font-extrabold">Reports processed</h2><p className="text-[11.5px] text-muted-foreground">Last 6 months</p><div className="mt-3 h-[168px] w-full md:h-[240px]"><ResponsiveContainer height="100%" width="100%"><BarChart data={months.slice(-6)}><CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} /><XAxis axisLine={false} dataKey="month" fontSize={11} tickLine={false} /><Tooltip /><Bar dataKey="count" fill="var(--color-chart-1)" radius={8} /></BarChart></ResponsiveContainer></div></div>

      <div className="rounded-3xl border border-border bg-card p-5 shadow-card"><h2 className="text-[14px] font-extrabold">By test category</h2><div className="mt-2 grid grid-cols-[132px_minmax(0,1fr)] items-center gap-3"><div className="h-[132px] w-[132px]"><ResponsiveContainer height="100%" width="100%"><PieChart><Tooltip /><Pie data={categories} dataKey="count" innerRadius={34} nameKey="label" outerRadius={62}>{categories.map((item, index) => <Cell fill={colors[index % colors.length]} key={item.label} />)}</Pie></PieChart></ResponsiveContainer></div><ul className="min-w-0 space-y-1.5">{categories.slice(0, 5).map((item, index) => <li className="flex items-center gap-2 text-[12px] font-semibold" key={item.label}><span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: colors[index % colors.length] }} /><span className="min-w-0 truncate text-muted-foreground">{item.label}</span><span className="ml-auto shrink-0">{item.percent}%</span></li>)}</ul></div></div>

      <div className="rounded-3xl border border-border bg-card p-5 shadow-card lg:min-h-full"><h2 className="text-[14px] font-extrabold">Status mix</h2><div className="mt-3 flex h-3 overflow-hidden rounded-full">{statuses.map((item, index) => <span key={item.label} style={{ backgroundColor: statusColor(item.label, index), width: `${item.percent}%` }} />)}</div><div className="mt-3 flex justify-between gap-2 text-[11.5px] font-semibold text-muted-foreground">{statuses.slice(0, 3).map((item) => <span key={item.label}>{item.label} {item.percent}%</span>)}</div></div>

      {exportError && <p className="rounded-2xl bg-destructive-soft p-3 text-[12px] text-destructive lg:col-span-2">{exportError}</p>}
      <button className="tap flex h-13 w-full items-center justify-center gap-2 rounded-2xl border border-input bg-card text-[14px] font-bold disabled:opacity-50 lg:col-span-2" disabled={isExporting} onClick={exportReports} type="button"><Download className="h-4 w-4" /> {isExporting ? "Preparing CSV…" : "Export CSV"}</button>
    </div>
  </PatientShell>;
}

function StatCard({ icon: Icon, label, value, loading, success = false }) { return <div className="rounded-3xl border border-border bg-card p-4 shadow-card"><Icon className={`h-4 w-4 ${success ? "text-success" : "text-primary"}`} /><p className="mt-2 text-[22px] font-extrabold leading-none">{loading ? "—" : typeof value === "number" ? value.toLocaleString("en-IN") : value}</p><p className="mt-1 text-[11.5px] font-semibold text-muted-foreground">{label}</p></div>; }
function withPercentages(items, labelKey) { const total = items.reduce((sum, item) => sum + item.count, 0); return items.map((item) => ({ label: item[labelKey] ?? "Other", count: item.count, percent: total ? Math.round((item.count / total) * 100) : 0 })); }
function statusColor(label, index) { const normalized = label.toLowerCase(); if (normalized === "normal") return "var(--color-success)"; if (normalized === "borderline") return "var(--color-warning)"; if (normalized === "critical") return "var(--color-destructive)"; return colors[index % colors.length]; }

export { AdminDashboardPage };
