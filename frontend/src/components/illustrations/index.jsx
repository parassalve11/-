// Lightweight, theme-aware SVG illustrations.
// They read the app's CSS color tokens (var(--primary), var(--accent), …) so
// they always match the active palette, and ship inline (no network requests).

const P = "var(--primary)";
const PS = "var(--primary-soft)";
const A = "var(--accent)";
const AS = "var(--accent-soft)";
const S = "var(--success)";
const CARD = "var(--card)";
const BORDER = "var(--border)";
const MUTED = "var(--muted)";

function Art({ className = "", label, viewBox = "0 0 200 160", children }) {
  return (
    <svg
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
      className={className}
      fill="none"
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

function ScanReportArt({ className, label = "Scan your report" }) {
  return (
    <Art className={className} label={label}>
      <ellipse cx="100" cy="140" fill={PS} rx="70" ry="10" opacity="0.7" />
      <rect x="52" y="26" width="78" height="104" rx="12" fill={CARD} stroke={BORDER} strokeWidth="2.5" />
      <rect x="66" y="44" width="34" height="8" rx="4" fill={P} />
      <rect x="66" y="62" width="50" height="6" rx="3" fill={PS} />
      <rect x="66" y="76" width="42" height="6" rx="3" fill={PS} />
      <rect x="66" y="90" width="50" height="6" rx="3" fill={PS} />
      <rect x="66" y="104" width="30" height="6" rx="3" fill={AS} />
      <circle cx="128" cy="112" r="26" fill={CARD} stroke={A} strokeWidth="5" />
      <line x1="146" y1="130" x2="160" y2="144" stroke={A} strokeWidth="6" strokeLinecap="round" />
      <path d="M118 112h20M128 102v20" stroke={A} strokeWidth="4" strokeLinecap="round" />
    </Art>
  );
}

function AiExplainsArt({ className, label = "AI explains it simply" }) {
  return (
    <Art className={className} label={label}>
      <ellipse cx="100" cy="140" fill={PS} rx="70" ry="10" opacity="0.7" />
      <rect x="30" y="40" width="86" height="66" rx="16" fill={P} />
      <path d="M56 106l-2 18 22-14z" fill={P} />
      <rect x="46" y="60" width="42" height="7" rx="3.5" fill="var(--primary-foreground)" opacity="0.95" />
      <rect x="46" y="76" width="54" height="7" rx="3.5" fill="var(--primary-foreground)" opacity="0.6" />
      <circle cx="140" cy="66" r="30" fill={AS} stroke={A} strokeWidth="2.5" />
      <path
        d="M140 48l4.5 11.5L156 64l-11.5 4.5L140 80l-4.5-11.5L124 64l11.5-4.5z"
        fill={A}
      />
      <circle cx="160" cy="44" r="4" fill={A} />
      <circle cx="120" cy="92" r="3" fill={A} />
    </Art>
  );
}

function RemindersArt({ className, label = "Reminders & privacy" }) {
  return (
    <Art className={className} label={label}>
      <ellipse cx="100" cy="140" fill={PS} rx="70" ry="10" opacity="0.7" />
      <path
        d="M100 30c-16 0-28 12-28 28 0 22-8 30-12 36 0 4 4 6 8 6h64c4 0 8-2 8-6-4-6-12-14-12-36 0-16-12-28-28-28z"
        fill={CARD}
        stroke={P}
        strokeWidth="3"
      />
      <path d="M90 112a10 10 0 0020 0z" fill={P} />
      <circle cx="100" cy="28" r="5" fill={A} />
      <circle cx="136" cy="48" r="20" fill={S} />
      <path d="M128 48l6 6 10-12" stroke="var(--success-foreground)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Art>
  );
}

function ChatWelcomeArt({ className, label = "Ask Swasthya AI" }) {
  return (
    <Art className={className} label={label}>
      <ellipse cx="100" cy="142" fill={PS} rx="66" ry="9" opacity="0.7" />
      <rect x="30" y="34" width="94" height="64" rx="18" fill={P} />
      <path d="M52 98l-2 16 20-12z" fill={P} />
      <circle cx="60" cy="66" r="5" fill="var(--primary-foreground)" />
      <circle cx="78" cy="66" r="5" fill="var(--primary-foreground)" />
      <circle cx="96" cy="66" r="5" fill="var(--primary-foreground)" />
      <rect x="104" y="70" width="66" height="46" rx="16" fill={AS} stroke={A} strokeWidth="2.5" />
      <path d="M150 116l3 12-16-8z" fill={AS} stroke={A} strokeWidth="2.5" />
      <path d="M120 92l4.5 9 9 .6-7 6 2.2 9-8.7-5-8.7 5 2.2-9-7-6 9-.6z" fill={A} />
    </Art>
  );
}

function EmptyReportsArt({ className, label = "No reports yet" }) {
  return (
    <Art className={className} label={label}>
      <ellipse cx="100" cy="138" fill={MUTED} rx="60" ry="9" />
      <path d="M40 58c0-6 5-11 11-11h26l10 11h51c6 0 11 5 11 11v43c0 6-5 11-11 11H51c-6 0-11-5-11-11z" fill={PS} />
      <rect x="58" y="66" width="84" height="56" rx="10" fill={CARD} stroke={BORDER} strokeWidth="2.5" />
      <rect x="72" y="82" width="34" height="6" rx="3" fill={BORDER} />
      <rect x="72" y="96" width="50" height="6" rx="3" fill={BORDER} />
      <circle cx="140" cy="118" r="17" fill={A} />
      <path d="M140 110v16M132 118h16" stroke="var(--accent-foreground)" strokeWidth="4" strokeLinecap="round" />
    </Art>
  );
}

function SecureShieldArt({ className, label = "Private & secure" }) {
  return (
    <Art className={className} label={label} viewBox="0 0 120 130">
      <path
        d="M60 12l38 14v34c0 28-18 46-38 54-20-8-38-26-38-54V26z"
        fill={P}
        opacity="0.12"
      />
      <path
        d="M60 12l38 14v34c0 28-18 46-38 54-20-8-38-26-38-54V26z"
        stroke={P}
        strokeWidth="3.5"
        fill="none"
      />
      <rect x="44" y="58" width="32" height="26" rx="6" fill={A} />
      <path d="M50 58v-8a10 10 0 0120 0v8" stroke={A} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="60" cy="70" r="4" fill="var(--accent-foreground)" />
      <rect x="58.5" y="70" width="3" height="8" rx="1.5" fill="var(--accent-foreground)" />
    </Art>
  );
}

export {
  AiExplainsArt,
  ChatWelcomeArt,
  EmptyReportsArt,
  RemindersArt,
  ScanReportArt,
  SecureShieldArt,
};
