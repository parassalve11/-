"use client";

import { HeartPulse, Home, MessageCircle, ShieldCheck, Upload, User } from "lucide-react";
import { useEffect, useRef } from "react";

import { useTranslate } from "../../hooks";
import { Brand } from "../Brand";

const navigation = [
  { id: "home", labelKey: "nav.home", icon: Home },
  { id: "chat", labelKey: "nav.chat", icon: MessageCircle },
  { id: "upload", labelKey: "nav.upload", icon: Upload },
  { id: "profile", labelKey: "nav.profile", icon: User },
];

// Phones keep the natural page scroll. From `md` up the shell becomes a fixed-height
// app frame (sidebar + scrolling content) so the chrome never drifts off-screen.
function PatientShell({ activeView, onNavigate, bottomNav = true, fill = false, navigationItems = navigation, scrollKey = activeView, workspaceLabel = "Your health space", user = null, children }) {
  const scrollRef = useRef(null);
  const t = useTranslate();

  // The desktop frame scrolls internally, so a screen change has to reset it
  // the way window.scrollTo resets the page scroll on phones.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [scrollKey]);

  const frameClass = bottomNav
    ? "md:flex md:h-[calc(100dvh-2.5rem)] lg:h-[calc(100dvh-4rem)]"
    : "md:flex";
  const contentClass = [
    "min-h-screen sm:min-h-[812px] md:min-h-0 md:flex-1",
    bottomNav ? "pb-24" : "",
    bottomNav && !fill ? "md:overflow-y-auto md:pb-8" : "",
    fill ? "md:flex md:flex-col md:overflow-hidden md:pb-0" : "",
  ].filter(Boolean).join(" ");

  // A nav item may carry a translation key or a literal label — the admin
  // workspace passes its own labels through.
  const labelFor = (item) => (item.labelKey ? t(item.labelKey) : item.label);

  return (
    <main className="app-canvas min-h-screen py-0 sm:py-10 md:flex md:items-center md:justify-center md:p-5 lg:p-8">
      <div className={`mx-auto w-full max-w-[420px] sm:max-w-[400px] ${bottomNav ? "md:max-w-[1440px]" : "md:max-w-[1120px]"}`}>
        <div className={`phone-shell relative overflow-hidden bg-background sm:rounded-[2.5rem] sm:border-[10px] sm:border-foreground/90 sm:shadow-float md:rounded-[2rem] md:!border md:!border-border md:shadow-float ${frameClass}`}>
          {bottomNav && (
            <aside className="hidden w-[224px] shrink-0 flex-col overflow-y-auto border-r border-border bg-card p-5 md:flex lg:w-[256px] lg:p-6">
              <Brand />
              <p className="mt-7 px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">{workspaceLabel}</p>
              <nav className="mt-3" aria-label="Main navigation">
                <ul className="space-y-1.5">
                  {navigationItems.map((item) => {
                    const { id, icon: Icon } = item;
                    const active = activeView === id;
                    return (
                      <li key={id}>
                        <button
                          aria-current={active ? "page" : undefined}
                          className={`tap flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left text-[13.5px] font-bold ${active ? "bg-primary-soft text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
                          onClick={() => onNavigate?.(id)}
                          type="button"
                        >
                          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                            <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 1.9} />
                          </span>
                          {labelFor(item)}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </nav>

              {user && (
                <button
                  className="tap mt-5 flex w-full items-center gap-3 rounded-2xl border border-border p-2.5 text-left"
                  onClick={() => onNavigate?.("profile")}
                  type="button"
                >
                  {user.avatarDataUrl ? (
                    <img alt="" className="h-9 w-9 shrink-0 rounded-xl object-cover" src={user.avatarDataUrl} />
                  ) : (
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary-soft text-[12px] font-extrabold text-primary">
                      {user.name?.slice(0, 2).toUpperCase() ?? "SW"}
                    </span>
                  )}
                  <span className="min-w-0">
                    <span className="block truncate text-[12.5px] font-bold">{user.name}</span>
                    <span className="block truncate text-[10.5px] capitalize text-muted-foreground">
                      {user.subscriptionPlan === "free" ? "Free plan" : `${user.subscriptionPlan} plan`}
                    </span>
                  </span>
                </button>
              )}

              <div className="mt-auto rounded-3xl bg-primary-soft p-4 text-primary">
                <span className="grid h-9 w-9 place-items-center rounded-2xl bg-primary text-primary-foreground"><ShieldCheck className="h-4 w-4" /></span>
                <p className="mt-3 text-[12.5px] font-extrabold">Private by design</p>
                <p className="mt-1 text-[11px] leading-relaxed text-primary/75">Your reports are encrypted and stay under your control.</p>
              </div>
              <p className="mt-4 flex items-center gap-2 px-1 text-[10.5px] font-semibold text-muted-foreground"><HeartPulse className="h-3.5 w-3.5 text-accent" /> Built for clearer care</p>
            </aside>
          )}
          <section className="relative flex min-w-0 flex-1 flex-col">
            <div className={contentClass} ref={scrollRef}>{children}</div>
          {bottomNav && (
            <nav className="absolute inset-x-0 bottom-0 border-t border-border bg-card/95 px-2 pb-3 pt-2 backdrop-blur md:hidden" aria-label="Mobile navigation">
              <ul className="grid" style={{ gridTemplateColumns: `repeat(${navigationItems.length}, minmax(0, 1fr))` }}>
                {navigationItems.map((item) => {
                  const { id, icon: Icon } = item;
                  const active = activeView === id;
                  return (
                    <li key={id}>
                      <button className={`tap flex w-full flex-col items-center gap-1 rounded-xl py-2 text-[11px] font-semibold ${active ? "text-primary" : "text-muted-foreground"}`} onClick={() => onNavigate(id)} type="button">
                        <span className={`grid h-8 w-8 place-items-center rounded-full ${active ? "bg-primary-soft" : ""}`}><Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 1.9} /></span>
                        {labelFor(item)}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          )}
          </section>
        </div>
      </div>
    </main>
  );
}

export { PatientShell };
