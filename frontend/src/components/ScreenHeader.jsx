import { ChevronLeft } from "lucide-react";

function ScreenHeader({ title, subtitle, onBack, action, tone = "plain" }) {
  const clinical = tone === "clinical";
  return (
    <header className={`px-5 pb-5 pt-8 md:px-8 md:pb-6 md:pt-8 lg:px-10 ${clinical ? "gradient-clinical text-primary-foreground" : "bg-background"}`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="flex min-w-0 items-start gap-3">
          {onBack && (
            <button aria-label="Go back" className={`tap mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border ${clinical ? "border-primary-foreground/25 bg-primary-foreground/10" : "border-border bg-card"}`} onClick={onBack} type="button"><ChevronLeft className="h-5 w-5" /></button>
          )}
          <div className="min-w-0">
            <h1 className="truncate text-[22px] font-extrabold tracking-tight md:text-[26px]">{title}</h1>
            {subtitle && <p className={`mt-1 text-[13px] leading-snug md:max-w-[46rem] md:text-[13.5px] ${clinical ? "text-primary-foreground/75" : "text-muted-foreground"}`}>{subtitle}</p>}
          </div>
        </div>
        {action}
      </div>
    </header>
  );
}

export { ScreenHeader };
