function LogoMark({ className }) {
  // Health pulse crossed with a leaf sprout — Allopathy meeting AYUSH.
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path
        d="M3 13h3l2-4 3 8 2.5-5 1.5 1H21"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 8.5c1.8-1.8 4-1.6 4-1.6s.2 2.2-1.6 4c-1.2 1.2-2.9 1.1-2.9 1.1s-.7-2.3.5-3.5z"
        fill="currentColor"
        opacity="0.9"
      />
    </svg>
  );
}

// "AI" is set in its own pill rather than as plain text: at 16px the two
// letters disappear next to "Swasthya", and the product name has to read as
// one unit at a glance.
function Wordmark({ compact = false, inverted = false }) {
  return (
    <strong
      className={`flex items-center gap-1.5 font-extrabold tracking-tight ${compact ? "text-[16px]" : "text-[19px]"}`}
    >
      Swasthya
      <span
        className={`rounded-md px-1.5 py-px font-extrabold leading-tight tracking-[0.06em] ${
          compact ? "text-[10px]" : "text-[11px]"
        } ${inverted ? "bg-white/20 text-white" : "bg-primary text-primary-foreground"}`}
      >
        AI
      </span>
    </strong>
  );
}

function Brand({ inverted = false, compact = false, tagline = "Reports made understandable" }) {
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
        <LogoMark className={compact ? "h-[18px] w-[18px]" : "h-5 w-5"} />
      </span>
      <span>
        <Wordmark compact={compact} inverted={inverted} />
        {!compact && tagline && (
          <small className={`mt-0.5 block text-[11px] ${inverted ? "text-white/65" : "text-muted-foreground"}`}>
            {tagline}
          </small>
        )}
      </span>
    </a>
  );
}

export { Brand, LogoMark, Wordmark };
