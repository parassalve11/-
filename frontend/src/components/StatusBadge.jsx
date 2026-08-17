function StatusBadge({ status, processing = false, className = "" }) {
  const normalized = status?.toLowerCase();
  const style = processing
    ? {
        uploaded: "bg-muted text-muted-foreground",
        processing: "bg-primary-soft text-primary",
        completed: "bg-success-soft text-success",
        failed: "bg-destructive-soft text-destructive",
      }[normalized]
    : normalized === "critical"
      ? "bg-destructive-soft text-destructive"
      : normalized === "borderline" || normalized === "high" || normalized === "low"
        ? "bg-warning-soft text-warning-foreground"
        : "bg-success-soft text-success";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${style} ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export { StatusBadge };
