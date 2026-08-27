import {
  AlertTriangle,
  Apple,
  BellRing,
  BookOpen,
  CalendarClock,
  Download,
  ExternalLink,
  HeartPulse,
  Loader2,
  MessageCircle,
  PlayCircle,
  Stethoscope,
  ThumbsDown,
  ThumbsUp,
} from "lucide-react";
import { useState } from "react";

import { Disclaimer } from "../../components/Disclaimer";
import { ScreenHeader } from "../../components/ScreenHeader";
import { StatusBadge } from "../../components/StatusBadge";
import { useTranslate } from "../../hooks";
import { MEDICAL_SYSTEMS } from "../../lib/shared/index.js";
import { formatDate } from "./report-ui";

const labels = { allopathy: "Allopathy", ayurveda: "Ayurveda", naturopathy: "Naturopathy", unani: "Unani", siddha: "Siddha", homeopathy: "Homeopathy" };
const flagStyle = { normal: "bg-success-soft text-success", low: "bg-warning-soft text-warning-foreground", high: "bg-warning-soft text-warning-foreground", critical: "bg-destructive-soft text-destructive" };

function ReportDetailPanel({ report, isLoading, isError, onClose, onAsk }) {
  const t = useTranslate();
  const [activeSystem, setActiveSystem] = useState("allopathy");
  const orderedSystems = ["allopathy", ...MEDICAL_SYSTEMS.filter((system) => system !== "allopathy")];
  const summary = report?.aiSummary;

  return <>
    <ScreenHeader action={<button aria-label="Download report" className="tap grid h-9 w-9 shrink-0 place-items-center rounded-full border border-primary-foreground/25 bg-primary-foreground/10 text-primary-foreground" type="button"><Download className="h-4 w-4" /></button>} onBack={onClose} subtitle={report ? `Swasthya AI secure report · ${formatDate(report.createdAt)}` : "Preparing secure analysis"} title={report?.reportType ?? "Report explanation"} tone="clinical" />
    <div className="space-y-4 px-5 pt-4 md:px-8 lg:px-10">
      {isLoading && <div className="flex items-center justify-center gap-2 rounded-3xl border border-border bg-card p-8 text-[12px] text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin text-primary" /> Loading secure analysis…</div>}
      {isError && <p className="rounded-3xl bg-destructive-soft p-4 text-[12px] text-destructive" role="alert">This report analysis could not be loaded.</p>}
      {report?.hasCriticalValues && <div className="rounded-3xl border border-destructive/30 bg-destructive-soft p-4"><p className="flex items-center gap-2 text-[14px] font-extrabold text-destructive"><AlertTriangle className="h-4.5 w-4.5 shrink-0" /> Seek immediate medical attention</p><p className="mt-1.5 text-[12.5px] leading-relaxed text-destructive/85">One or more values are in an emergency range. Visit your nearest hospital or physician today and use the original laboratory report for clinical decisions.</p></div>}
      {report && ["uploaded", "processing"].includes(report.processingStatus) && <div className="rounded-3xl border border-primary/25 bg-primary-soft p-4"><p className="flex items-center gap-2 text-[14px] font-extrabold text-primary"><Loader2 className="h-4 w-4 animate-spin" /> Analysis in progress</p><p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">We are reading your report and preparing the explanation.</p></div>}
      {report?.processingStatus === "failed" && <div className="rounded-3xl border border-destructive/30 bg-destructive-soft p-4 text-[12.5px] text-destructive">We could not process this report safely. Try uploading a clearer scan.</div>}

      {summary && <div className="space-y-4 lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(300px,0.75fr)] lg:items-start lg:gap-5 lg:space-y-0">
        <div className="space-y-4">
          <div className="surface rounded-3xl p-5 md:p-6"><div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3"><h2 className="flex min-w-0 items-center gap-2 text-[14px] font-extrabold"><Stethoscope className="h-4 w-4 shrink-0 text-primary" /> {t("report.whatThisMeans")}</h2><StatusBadge status={summary.status} /></div><p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground md:text-[14px]">{summary.explanation}</p>{onAsk && <button className="tap mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary-soft py-3 text-[13px] font-bold text-primary" onClick={() => onAsk(report.id)} type="button"><MessageCircle className="h-4 w-4" /> Ask Swasthya AI about this report</button>}</div>

          {summary.dietPlan && <DietCard plan={summary.dietPlan} title={t("report.diet")} />}
          {summary.lifestylePlan?.length > 0 && <LifestyleCard items={summary.lifestylePlan} title={t("report.lifestyle")} />}
          {summary.medicationDiscussion && <MedicationCard text={summary.medicationDiscussion} title={t("report.medication")} />}

          {report.parsedData?.parameters?.length > 0 && <div className="surface rounded-3xl p-5 md:p-6"><h2 className="text-[14px] font-extrabold">{t("report.yourValues")}</h2><ul className="mt-3 divide-y divide-border">{report.parsedData.parameters.map((parameter, index) => { const flag = (parameter.flag ?? "normal").toLowerCase(); return <li className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-3 md:grid-cols-[minmax(0,1fr)_140px]" key={`${parameter.name}-${index}`}><div className="min-w-0"><p className="truncate text-[13.5px] font-bold">{parameter.name}</p><p className="mt-0.5 text-[11.5px] text-muted-foreground">Normal {parameter.referenceRange ?? "range not provided"} {parameter.unit}</p></div><div className="shrink-0 text-right"><p className="text-[15px] font-extrabold leading-none">{parameter.value}<span className="ml-1 text-[11px] font-semibold text-muted-foreground">{parameter.unit}</span></p><span className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide ${flagStyle[flag] ?? flagStyle.normal}`}>{flag}</span></div></li>; })}</ul></div>}
        </div>

        <aside className="space-y-4 lg:sticky lg:top-6">
          {summary.learningResources?.length > 0 && <LearnCard resources={summary.learningResources} title={t("report.learn")} />}

          <div className="surface min-w-0 rounded-3xl p-5"><h2 className="text-[14px] font-extrabold">Guidance across 6 systems</h2><p className="mt-1 text-[11.5px] text-muted-foreground">General lifestyle principles only — no medicines or dosages.</p><div className="hide-scrollbar -mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1 lg:flex-wrap lg:overflow-visible">{orderedSystems.map((system) => <button className={`tap shrink-0 rounded-full border px-3.5 py-2 text-[12px] font-bold ${activeSystem === system ? "border-primary bg-primary text-primary-foreground" : "border-input bg-background text-muted-foreground"}`} key={system} onClick={() => setActiveSystem(system)} type="button">{labels[system]}</button>)}</div><p className="mt-4 rounded-2xl bg-muted p-4 text-[13px] leading-relaxed text-muted-foreground">{summary.pathyGuidance?.[activeSystem] ?? "Guidance is being prepared."}</p></div>

          {report.nextFollowUpDate && <div className="rounded-3xl border border-accent/25 bg-accent-soft p-5"><div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3"><div className="min-w-0"><p className="flex items-center gap-2 text-[13px] font-extrabold"><CalendarClock className="h-4 w-4 shrink-0" /> Next test due</p><p className="mt-1 text-[20px] font-extrabold leading-none">{formatDate(report.nextFollowUpDate)}</p></div><span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-card px-3 py-2 text-[11.5px] font-bold"><BellRing className="h-3.5 w-3.5" /> SMS on</span></div></div>}
          <Disclaimer />
        </aside>
      </div>}
    </div>
  </>;
}

function DietCard({ plan, title }) {
  return (
    <section className="surface rounded-3xl p-5 md:p-6">
      <h2 className="flex items-center gap-2 text-[14px] font-extrabold">
        <Apple className="h-4 w-4 text-success" /> {title}
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <FoodList
          icon={ThumbsUp}
          items={plan.emphasise}
          label="Eat more of"
          tone="border-success/25 bg-success-soft/50 text-success"
        />
        <FoodList
          icon={ThumbsDown}
          items={plan.limit}
          label="Go easy on"
          tone="border-warning/30 bg-warning-soft/50 text-warning-foreground"
        />
      </div>
      {plan.note && (
        <p className="mt-3 rounded-2xl bg-muted p-3.5 text-[12.5px] leading-relaxed text-muted-foreground">
          {plan.note}
        </p>
      )}
    </section>
  );
}

function FoodList({ icon: Icon, items, label, tone }) {
  if (!items?.length) return null;
  return (
    <div className={`rounded-2xl border p-4 ${tone}`}>
      <p className="flex items-center gap-1.5 text-[12px] font-extrabold uppercase tracking-wide">
        <Icon className="h-3.5 w-3.5" /> {label}
      </p>
      <ul className="mt-2 space-y-1.5">
        {items.map((item) => (
          <li className="text-[12.5px] leading-snug text-foreground/80" key={item}>
            • {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LifestyleCard({ items, title }) {
  return (
    <section className="surface rounded-3xl p-5 md:p-6">
      <h2 className="flex items-center gap-2 text-[14px] font-extrabold">
        <HeartPulse className="h-4 w-4 text-accent" /> {title}
      </h2>
      <ol className="mt-3 space-y-2.5">
        {items.map((item, index) => (
          <li className="flex items-start gap-3" key={item}>
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-[11px] font-extrabold text-accent">
              {index + 1}
            </span>
            <span className="text-[13px] leading-relaxed text-muted-foreground">{item}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

// Deliberately framed as questions for a clinician. Swasthya AI never names a
// medicine or a dose, and the copy has to make that boundary obvious rather
// than leave a patient expecting a prescription that will not come.
function MedicationCard({ text, title }) {
  return (
    <section className="rounded-3xl border border-primary/20 bg-primary-soft/60 p-5 md:p-6">
      <h2 className="flex items-center gap-2 text-[14px] font-extrabold text-primary">
        <Stethoscope className="h-4 w-4" /> {title}
      </h2>
      <p className="mt-2.5 text-[13px] leading-relaxed text-foreground/80">{text}</p>
      <p className="mt-3 border-t border-primary/15 pt-3 text-[11px] leading-relaxed text-muted-foreground">
        Swasthya AI never names a medicine or a dose. Only a licensed practitioner who has seen your
        full history can prescribe or change treatment.
      </p>
    </section>
  );
}

function LearnCard({ resources, title }) {
  return (
    <section className="surface rounded-3xl p-5">
      <h2 className="flex items-center gap-2 text-[14px] font-extrabold">
        <BookOpen className="h-4 w-4 text-primary" /> {title}
      </h2>
      <p className="mt-1 text-[11.5px] text-muted-foreground">
        Short explainers chosen for the values in this report.
      </p>
      <ul className="mt-3 space-y-2">
        {resources.map((resource) => (
          <li key={resource.url}>
            <a
              className="tap flex items-start gap-3 rounded-2xl border border-border bg-background p-3 text-left"
              href={resource.url}
              rel="noreferrer noopener"
              target="_blank"
            >
              <span
                className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-xl ${
                  resource.kind === "video"
                    ? "bg-destructive-soft text-destructive"
                    : "bg-primary-soft text-primary"
                }`}
              >
                {resource.kind === "video" ? (
                  <PlayCircle className="h-4 w-4" />
                ) : (
                  <BookOpen className="h-4 w-4" />
                )}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[12.5px] font-bold leading-snug">{resource.title}</span>
                <span className="mt-0.5 block truncate text-[11px] text-muted-foreground">
                  {resource.source} · {resource.topic}
                </span>
              </span>
              <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted-foreground" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export { ReportDetailPanel };
