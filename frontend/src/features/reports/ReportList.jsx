import { ChevronRight, LoaderCircle } from "lucide-react";

import { EmptyReportsArt } from "../../components/illustrations";
import { StatusBadge } from "../../components/StatusBadge";
import { formatDate } from "./report-ui";

function ReportList({ reports, isLoading, isError, onSelect, onUpload }) {
  if (isLoading) return <div className="flex items-center justify-center gap-2 rounded-3xl border border-border bg-card p-7 text-[12px] text-muted-foreground"><LoaderCircle className="h-4 w-4 animate-spin text-primary" /> Loading reports…</div>;
  if (isError) return <p className="rounded-3xl border border-destructive/25 bg-destructive-soft p-4 text-[12px] leading-relaxed text-destructive" role="alert">Your report history could not be loaded. Please try again.</p>;
  if (reports.length === 0) return <div className="rounded-3xl border border-dashed border-border bg-card p-7 text-center"><EmptyReportsArt className="mx-auto h-28 w-full max-w-[180px]" /><p className="mt-3 text-[14px] font-extrabold">No reports yet</p><p className="mt-1 text-[12px] text-muted-foreground">Your first secure upload will appear here.</p>{onUpload && <button className="tap mt-4 rounded-2xl bg-primary px-4 py-2.5 text-[12px] font-bold text-primary-foreground" onClick={onUpload} type="button">Upload a report</button>}</div>;

  return <ul className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-3 lg:space-y-0">
    {reports.map((report) => (
      <li className="h-full" key={report.id}>
        <button className="tap block h-full w-full rounded-3xl border border-border bg-card p-4 text-left shadow-card" onClick={() => onSelect(report.id)} type="button">
          <span className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <span className="min-w-0"><span className="block truncate text-[15px] font-extrabold tracking-tight">{report.reportType ?? "Pathology report"}</span><span className="mt-0.5 block truncate text-[12px] text-muted-foreground">Swasthya AI secure report</span></span>
            {report.aiStatus ? <StatusBadge status={report.aiStatus} /> : <StatusBadge processing status={report.processingStatus} />}
          </span>
          <span className="mt-3 flex items-center justify-between border-t border-border pt-3"><span className="text-[12px] font-semibold text-muted-foreground">{formatDate(report.createdAt)}</span><span className="inline-flex items-center gap-1 text-[12px] font-bold text-primary">Read explanation <ChevronRight className="h-3.5 w-3.5" /></span></span>
        </button>
      </li>
    ))}
  </ul>;
}

export { ReportList };
