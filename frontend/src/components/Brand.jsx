import { HeartPulse } from "lucide-react";

function Brand({ inverted = false, compact = false }) {
  return (
    <a
      className={`inline-flex items-center gap-3 ${inverted ? "text-primary-foreground" : "text-foreground"}`}
      href="/"
    >
      <span
        className={`grid place-items-center rounded-2xl ${compact ? "h-9 w-9" : "h-11 w-11"} ${
          inverted ? "bg-white/14 text-white" : "bg-primary text-primary-foreground"
        }`}
      >
        <HeartPulse className={compact ? "h-[18px] w-[18px]" : "h-5 w-5"} strokeWidth={2.5} />
      </span>
      <span>
        <strong className={`block font-extrabold tracking-tight ${compact ? "text-[16px]" : "text-[19px]"}`}>
          Swasthya
        </strong>
        {!compact && (
          <small className={`block text-[11px] ${inverted ? "text-white/65" : "text-muted-foreground"}`}>
            Reports made understandable
          </small>
        )}
      </span>
    </a>
  );
}

export { Brand };
