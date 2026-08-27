"use client";

import { Check, Languages, Monitor, Moon, Sparkles, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { hasInterfaceStrings } from "../../lib/i18n";
import { SUPPORTED_LANGUAGES } from "../../lib/shared/index.js";
import { applyTheme, readStoredTheme } from "../../lib/theme";

const THEME_OPTIONS = [
  {
    id: "light",
    label: "Light",
    icon: Sun,
    note: "Bright, high contrast",
    swatch: "linear-gradient(135deg, #ffffff 0%, #eef4f3 55%, #d8e7e4 100%)",
  },
  {
    id: "dark",
    label: "Dark",
    icon: Moon,
    note: "Easier at night",
    swatch: "linear-gradient(135deg, #1b2529 0%, #141d20 55%, #0e1517 100%)",
  },
  {
    id: "system",
    label: "System",
    icon: Monitor,
    note: "Follows your phone",
    swatch: "linear-gradient(135deg, #ffffff 0%, #ffffff 49%, #141d20 51%, #141d20 100%)",
  },
];

function AppearanceCard({ title = "Appearance" }) {
  // The stored theme cannot be read during render without risking a hydration
  // mismatch, so the control starts neutral and syncs on mount.
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    setTheme(readStoredTheme());
  }, []);

  function choose(next) {
    setTheme(next);
    applyTheme(next);
  }

  return (
    <section className="surface rounded-3xl p-5">
      <h2 className="text-[13.5px] font-extrabold">{title}</h2>
      <p className="mt-0.5 text-[11.5px] text-muted-foreground">
        Swasthya AI matches your phone by default.
      </p>
      <div className="mt-3 grid grid-cols-3 gap-2.5">
        {THEME_OPTIONS.map(({ id, label, icon: Icon, note, swatch }) => {
          const active = theme === id;
          return (
            <button
              aria-pressed={active}
              className={`tap overflow-hidden rounded-2xl border text-left ${
                active ? "border-primary ring-2 ring-primary/20" : "border-border"
              }`}
              key={id}
              onClick={() => choose(id)}
              type="button"
            >
              <span
                aria-hidden
                className="block h-12 w-full border-b border-border"
                style={{ backgroundImage: swatch }}
              />
              <span className="flex items-center gap-1.5 px-2.5 pb-2 pt-2 text-[12px] font-bold">
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {label}
                {active && <Check className="ml-auto h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={3} />}
              </span>
              <span className="block px-2.5 pb-2.5 text-[10.5px] leading-tight text-muted-foreground">
                {note}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function LanguageCard({ language, onChange, isSaving = false, title = "Language" }) {
  return (
    <section className="surface rounded-3xl p-5">
      <h2 className="flex items-center gap-2 text-[13.5px] font-extrabold">
        <Languages className="h-4 w-4 text-primary" /> {title}
      </h2>
      <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
        Your report explanations and every assistant answer are written in this language.
      </p>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {SUPPORTED_LANGUAGES.map(({ code, name, nativeName }) => {
          const active = language === code;
          return (
            <button
              aria-pressed={active}
              className={`tap rounded-2xl border px-3 py-2.5 text-left disabled:opacity-60 ${
                active ? "border-primary bg-primary-soft text-primary" : "border-border bg-background"
              }`}
              disabled={isSaving}
              key={code}
              onClick={() => onChange(code)}
              type="button"
            >
              <span className="block truncate text-[13px] font-extrabold">{nativeName}</span>
              <span
                className={`mt-0.5 block truncate text-[10.5px] ${active ? "text-primary/75" : "text-muted-foreground"}`}
              >
                {/* Being explicit about which languages only translate the AI's
                    answers is more honest than letting a picker imply the whole
                    interface changes. */}
                {hasInterfaceStrings(code) ? name : `${name} · AI answers`}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "₹0",
    cadence: "forever",
    perks: ["Unlimited report uploads", "3 assistant questions", "Six-system guidance"],
  },
  {
    id: "plus",
    name: "Plus",
    price: "₹149",
    cadence: "per month",
    highlight: true,
    perks: [
      "Unlimited assistant questions",
      "Diet and lifestyle plans on every report",
      "SMS follow-up reminders",
    ],
  },
  {
    id: "family",
    name: "Family",
    price: "₹349",
    cadence: "per month",
    perks: ["Everything in Plus", "Up to 5 family members", "Priority report processing"],
  },
];

function PlanCards({ currentPlan, onChoose, isSaving = false, error = "" }) {
  return (
    <div>
      <ul className="grid gap-3 md:grid-cols-3">
        {PLANS.map((plan) => {
          const active = currentPlan === plan.id;
          return (
            <li
              className={`surface flex flex-col rounded-3xl p-5 ${
                plan.highlight && !active ? "ring-2 ring-primary/25" : ""
              } ${active ? "ring-2 ring-primary" : ""}`}
              key={plan.id}
            >
              <div className="flex items-center gap-2">
                <h3 className="text-[15px] font-extrabold">{plan.name}</h3>
                {plan.highlight && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-accent">
                    <Sparkles className="h-3 w-3" /> Popular
                  </span>
                )}
              </div>
              <p className="mt-2">
                <span className="text-[24px] font-extrabold leading-none">{plan.price}</span>
                <span className="ml-1.5 text-[11.5px] font-semibold text-muted-foreground">
                  {plan.cadence}
                </span>
              </p>
              <ul className="mt-3 flex-1 space-y-1.5">
                {plan.perks.map((perk) => (
                  <li className="flex items-start gap-2 text-[12px] leading-snug text-muted-foreground" key={perk}>
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" strokeWidth={3} />
                    {perk}
                  </li>
                ))}
              </ul>
              <button
                className={`tap mt-4 h-11 w-full rounded-2xl text-[13.5px] font-bold disabled:opacity-50 ${
                  active
                    ? "border border-border bg-muted text-muted-foreground"
                    : "bg-primary text-primary-foreground"
                }`}
                disabled={active || isSaving}
                onClick={() => onChoose(plan.id)}
                type="button"
              >
                {active ? "Current plan" : isSaving ? "Updating…" : `Choose ${plan.name}`}
              </button>
            </li>
          );
        })}
      </ul>
      {error && (
        <p className="mt-3 rounded-2xl bg-destructive-soft px-4 py-3 text-[12px] text-destructive" role="alert">
          {error}
        </p>
      )}
      <p className="mt-3 text-[11px] leading-relaxed text-muted-foreground">
        Plans are recorded on your account immediately. Payment collection is handled by your lab or
        by Swasthya AI billing, and no card details are stored in this app.
      </p>
    </div>
  );
}

export { AppearanceCard, LanguageCard, PLANS, PlanCards };
