import { MEDICAL_DISCLAIMER } from "../lib/shared/index.js";

function Disclaimer({ text = MEDICAL_DISCLAIMER }) {
  return <p className="rounded-2xl border border-border bg-muted px-4 py-3 text-[11px] leading-relaxed text-muted-foreground">{text}</p>;
}

export { Disclaimer };
