"use client";

import { TrendingUp } from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { StatusBadge } from "../../components/StatusBadge";

// Each report carries a categorical verdict, not a number, so the trend is
// plotted on a fixed three-step scale. Higher is healthier, which makes a
// falling line mean what a reader expects it to mean.
const SCORES = { Normal: 3, Borderline: 2, Critical: 1 };
const SCORE_LABELS = { 1: "Critical", 2: "Borderline", 3: "Normal" };

function shortDate(value) {
  const date = new Date(value);
  return `${String(date.getDate()).padStart(2, "0")} ${date.toLocaleString("en-IN", { month: "short" })}`;
}

function toSeries(reports) {
  return reports
    .filter((report) => report.aiStatus && SCORES[report.aiStatus])
    .slice(0, 12)
    .map((report) => ({
      label: shortDate(report.createdAt),
      score: SCORES[report.aiStatus],
      status: report.aiStatus,
      reportType: report.reportType ?? "Pathology report",
    }))
    .reverse();
}

function TrendTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;
  return (
    <div className="surface rounded-2xl px-3 py-2">
      <p className="text-[12px] font-extrabold">{point.reportType}</p>
      <p className="mt-0.5 text-[11px] text-muted-foreground">{point.label}</p>
      <p className="mt-1.5 text-[11px] font-bold text-primary">{point.status}</p>
    </div>
  );
}

function HealthTrendChart({ reports, isLoading, title, subtitle, className = "" }) {
  const series = toSeries(reports);
  const latest = series.at(-1);
  const previous = series.at(-2);
  const direction = latest && previous ? latest.score - previous.score : 0;

  return (
    <section className={`surface rounded-3xl p-5 md:p-6 ${className}`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h2 className="text-[15px] font-extrabold tracking-tight md:text-[17px]">{title}</h2>
          <p className="mt-0.5 text-[11.5px] text-muted-foreground">{subtitle}</p>
        </div>
        {latest && <StatusBadge status={latest.status} />}
      </div>

      {isLoading ? (
        <div className="skeleton mt-4 h-[160px] w-full rounded-2xl md:h-[200px]" />
      ) : series.length < 2 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-border px-4 py-8 text-center">
          <TrendingUp className="mx-auto h-5 w-5 text-muted-foreground" />
          <p className="mt-2 text-[12.5px] font-bold">
            {series.length === 0 ? "No analysed reports yet" : "One report so far"}
          </p>
          <p className="mt-1 text-[11.5px] leading-relaxed text-muted-foreground">
            Upload a second report and this chart will track how your results move over time.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-4 h-[168px] w-full md:h-[210px]">
            <ResponsiveContainer height="100%" width="100%">
              <AreaChart data={series} margin={{ top: 4, right: 4, bottom: 0, left: -18 }}>
                <defs>
                  <linearGradient id="swasthya-trend" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-chart-1)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-chart-1)" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--color-border)" strokeDasharray="3 3" vertical={false} />
                <XAxis
                  axisLine={false}
                  dataKey="label"
                  fontSize={11}
                  stroke="var(--color-muted-foreground)"
                  tickLine={false}
                  tickMargin={8}
                />
                <YAxis
                  axisLine={false}
                  domain={[0.6, 3.4]}
                  fontSize={10}
                  stroke="var(--color-muted-foreground)"
                  tickFormatter={(value) => SCORE_LABELS[value] ?? ""}
                  tickLine={false}
                  ticks={[1, 2, 3]}
                  width={78}
                />
                <Tooltip content={<TrendTooltip />} cursor={{ stroke: "var(--color-border)" }} />
                <Area
                  activeDot={{ r: 5, strokeWidth: 0 }}
                  dataKey="score"
                  dot={{ r: 3, strokeWidth: 0, fill: "var(--color-chart-1)" }}
                  fill="url(#swasthya-trend)"
                  stroke="var(--color-chart-1)"
                  strokeWidth={2.5}
                  type="monotone"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-1 text-[11.5px] font-semibold text-muted-foreground">
            {direction > 0
              ? "Your most recent report reads better than the one before it."
              : direction < 0
                ? "Your most recent report reads less well than the one before it — worth a doctor's review."
                : "Your last two reports read the same."}
          </p>
        </>
      )}
    </section>
  );
}

export { HealthTrendChart };
