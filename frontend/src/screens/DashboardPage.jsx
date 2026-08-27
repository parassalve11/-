import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  AlertTriangle,
  BellRing,
  CalendarClock,
  ChevronRight,
  CreditCard,
  FileLock2,
  FlaskConical,
  Globe,
  Languages,
  LockKeyhole,
  LogOut,
  MessageCircle,
  Palette,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useState } from "react";

import { Disclaimer } from "../components/Disclaimer";
import { PatientShell } from "../components/layout/PatientShell";
import { PhotoCard } from "../components/media/PhotoCard";
import { ScreenHeader } from "../components/ScreenHeader";
import { ChatPanel } from "../features/chat/ChatPanel";
import { HealthTrendChart } from "../features/health/HealthTrendChart";
import { AvatarUploader, initialsOf } from "../features/profile/AvatarUploader";
import { AppearanceCard, LanguageCard, PlanCards } from "../features/profile/SettingsPanels";
import { ReportDetailPanel } from "../features/reports/ReportDetailPanel";
import { ReportList } from "../features/reports/ReportList";
import { formatDate } from "../features/reports/report-ui";
import { UploadReportPanel } from "../features/reports/UploadReportPanel";
import { useAppDispatch, useLanguage, useTranslate } from "../hooks";
import { apiRequest, uploadReportFile } from "../lib/api";
import { FEATURE_IMAGES } from "../lib/images";
import { languageChanged, signedOut, userUpdated } from "../store";

function DashboardPage({ token, user }) {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const t = useTranslate();
  const language = useLanguage();
  const [activeView, setActiveView] = useState("home");
  const [file, setFile] = useState(null);
  const [uploadError, setUploadError] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [chatReportId, setChatReportId] = useState(null);

  const reportsQuery = useQuery({
    queryKey: ["reports", token],
    queryFn: () => apiRequest("/reports", { token }),
    refetchInterval: (query) => query.state.data?.reports.some((report) => ["uploaded", "processing"].includes(report.processingStatus)) ? 3000 : false,
  });
  const reportDetailQuery = useQuery({
    queryKey: ["report", token, selectedReportId],
    queryFn: () => apiRequest(`/reports/${selectedReportId}`, { token }),
    enabled: Boolean(selectedReportId),
    refetchInterval: (query) => ["uploaded", "processing"].includes(query.state.data?.report.processingStatus ?? "") ? 3000 : false,
  });
  const uploadMutation = useMutation({
    mutationFn: (selectedFile) => uploadReportFile(selectedFile, token, setUploadProgress),
    onSuccess: async (result) => {
      setFile(null); setUploadError(""); setSelectedReportId(result.report.id); setActiveView("detail");
      await queryClient.invalidateQueries({ queryKey: ["reports", token] });
    },
    onError: (error) => setUploadError(error instanceof Error ? error.message : "The report could not be uploaded."),
    onSettled: () => window.setTimeout(() => setUploadProgress(0), 500),
  });

  function navigate(view) {
    setActiveView(view); if (view !== "detail") setSelectedReportId(null);
    if (view === "chat") setChatReportId(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function selectReport(reportId) { setSelectedReportId(reportId); setActiveView("detail"); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function askAboutReport(reportId) { setChatReportId(reportId); setActiveView("chat"); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function startUpload(selectedFile) { setUploadError(""); setUploadProgress(0); uploadMutation.mutate(selectedFile); }

  // The quota travels on the user record, so a spent prompt has to be written
  // back to the store or the counter resets whenever the chat screen remounts.
  function applyQuota(quota) {
    dispatch(userUpdated({ ...user, chatQuota: quota, subscriptionPlan: quota.plan }));
  }

  const reports = reportsQuery.data?.reports ?? [];
  const navView = activeView === "detail" ? "home" : ["edit_profile", "insights", "settings", "plans"].includes(activeView) ? "profile" : activeView;

  return <PatientShell activeView={navView} bottomNav fill={activeView === "chat"} onNavigate={navigate} scrollKey={activeView} user={user}>
    {activeView === "home" && <HomeScreen isError={reportsQuery.isError} isLoading={reportsQuery.isLoading} onOpenChat={() => navigate("chat")} onSelect={selectReport} onUpload={() => navigate("upload")} reports={reports} t={t} user={user} />}
    {activeView === "upload" && <><ScreenHeader onBack={() => navigate("home")} subtitle={t("upload.subtitle")} title={t("upload.title")} /><UploadReportPanel error={uploadError} file={file} isUploading={uploadMutation.isPending} onFileChange={(nextFile) => { setFile(nextFile); setUploadError(""); }} onStart={startUpload} progress={uploadProgress} /></>}
    {activeView === "chat" && <ChatPanel key={chatReportId ?? "general"} language={language} onBack={() => navigate("home")} onQuotaChange={applyQuota} onUpgrade={() => navigate("plans")} quota={user.chatQuota} reportId={chatReportId ?? undefined} token={token} />}
    {activeView === "detail" && <ReportDetailPanel isError={reportDetailQuery.isError} isLoading={reportDetailQuery.isLoading} key={selectedReportId} onAsk={askAboutReport} onClose={() => navigate("home")} report={reportDetailQuery.data?.report} />}
    {activeView === "profile" && <ProfileScreen onEdit={() => navigate("edit_profile")} onOpenInsights={() => navigate("insights")} onOpenPlans={() => navigate("plans")} onOpenSettings={() => navigate("settings")} onSignOut={() => dispatch(signedOut())} t={t} user={user} />}
    {activeView === "edit_profile" && <ProfileEditor onBack={() => navigate("profile")} onUpdated={(nextUser) => { dispatch(userUpdated(nextUser)); navigate("profile"); }} token={token} user={user} />}
    {activeView === "settings" && <SettingsScreen language={language} onBack={() => navigate("profile")} onUpdated={(nextUser) => dispatch(userUpdated(nextUser))} t={t} token={token} user={user} />}
    {activeView === "plans" && <PlansScreen onBack={() => navigate("profile")} onUpdated={(nextUser) => dispatch(userUpdated(nextUser))} token={token} user={user} />}
    {activeView === "insights" && <PartnerAccessScreen onBack={() => navigate("profile")} />}
  </PatientShell>;
}

function HomeScreen({ isError, isLoading, onOpenChat, onSelect, onUpload, reports, t, user }) {
  const critical = reports.find((report) => report.hasCriticalValues);
  const nextFollowUp = reports.map((report) => report.nextFollowUpDate).filter(Boolean).sort()[0];
  const shortDate = nextFollowUp ? formatShortDate(nextFollowUp) : "—";
  const quota = user.chatQuota;
  return <>
    <header className="gradient-clinical px-5 pb-12 pt-9 text-primary-foreground md:px-8 md:pb-14 md:pt-10 lg:px-10"><div className="mx-auto grid max-w-[1120px] grid-cols-[minmax(0,1fr)_auto] items-center gap-3"><div className="min-w-0"><p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary-foreground/70">{t("home.greeting")}</p><h1 className="truncate text-[24px] font-extrabold tracking-tight md:text-[30px]">{user.name}</h1><p className="mt-0.5 truncate text-[12.5px] text-primary-foreground/70 md:text-[13px]">Pune, Maharashtra · {user.age ?? "—"}y · {capitalize(user.gender)}</p></div>{user.avatarDataUrl ? <img alt="" className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-primary-foreground/30 md:h-12 md:w-12" src={user.avatarDataUrl} /> : <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary-foreground/15 text-[15px] font-extrabold md:h-12 md:w-12">{initialsOf(user.name)}</div>}</div></header>
    <div className="animate-fade-in -mt-7 px-5 md:px-8 lg:px-10">
      <div className="mx-auto max-w-[1120px]">
      {critical && <button className="tap block w-full rounded-3xl border border-destructive/25 bg-destructive-soft p-4 text-left shadow-card" onClick={() => onSelect(critical.id)} type="button"><div className="flex items-start gap-3"><span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-destructive text-destructive-foreground"><AlertTriangle className="h-[18px] w-[18px]" /></span><div className="min-w-0"><p className="text-[13.5px] font-extrabold text-destructive">{t("home.criticalTitle")}</p><p className="mt-1 text-[12px] leading-snug text-destructive/85">A value in {critical.reportType ?? "this report"} is in the critical range. Please consult a doctor today.</p><span className="mt-2 inline-flex items-center text-[12px] font-bold text-destructive">{t("home.openReport")} <ChevronRight className="h-3.5 w-3.5" /></span></div></div></button>}
      <div className="mt-4 xl:grid xl:grid-cols-[minmax(0,1fr)_300px] xl:items-start xl:gap-5">
        <aside className="xl:col-start-2">
          <div className="grid grid-cols-2 gap-3"><div className="surface rounded-3xl p-4"><FlaskConical className="h-4 w-4 text-primary" /><p className="mt-2 text-[22px] font-extrabold leading-none">{isLoading ? "—" : reports.length}</p><p className="mt-1 text-[11.5px] font-semibold text-muted-foreground">{t("home.reportsScanned")}</p></div><div className="surface rounded-3xl p-4"><CalendarClock className="h-4 w-4 text-accent" /><p className="mt-2 text-[22px] font-extrabold leading-none">{shortDate}</p><p className="mt-1 text-[11.5px] font-semibold text-muted-foreground">{t("home.nextTestDue")}</p></div></div>
          <button className="tap mt-4 flex w-full items-center gap-3 rounded-3xl border border-primary/20 bg-primary-soft p-4 text-left shadow-card" onClick={onOpenChat} type="button"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground"><MessageCircle className="h-5 w-5" /></span><span className="min-w-0 flex-1"><span className="flex items-center gap-1.5 text-[14px] font-extrabold text-primary">{t("home.askTitle")} <Sparkles className="h-3.5 w-3.5" /></span><span className="mt-0.5 block truncate text-[12px] text-primary/80">{quota && !quota.unlimited ? `${quota.remaining} ${t("chat.freeLeft")}` : t("home.askSubtitle")}</span></span><ChevronRight className="h-5 w-5 shrink-0 text-primary" /></button>
          <PhotoCard className="mt-4 hidden h-32 xl:block" image={FEATURE_IMAGES.nutrition} overlay>
            <div className="px-4 pb-3 pt-[5.5rem]"><p className="text-[13px] font-extrabold text-white">Eat for your results</p><p className="text-[11px] text-white/80">Every report comes with a diet plan</p></div>
          </PhotoCard>
        </aside>
        <section className="mt-7 space-y-4 xl:col-start-1 xl:row-start-1 xl:mt-0">
          <HealthTrendChart isLoading={isLoading} reports={reports} subtitle={t("home.trendSubtitle")} title={t("home.trendTitle")} />
          <div>
            <div className="flex items-center justify-between gap-3"><div><h2 className="text-[15px] font-extrabold tracking-tight md:text-[17px]">{t("home.historyTitle")}</h2><span className="text-[12px] font-semibold text-muted-foreground">{t("home.historySubtitle")}</span></div><button className="tap hidden items-center gap-2 rounded-2xl bg-accent px-4 py-2.5 text-[12.5px] font-bold text-accent-foreground md:inline-flex" onClick={onUpload} type="button"><Plus className="h-4 w-4" /> {t("home.uploadReport")}</button></div>
            <div className="mt-3"><ReportList isError={isError} isLoading={isLoading} onSelect={onSelect} onUpload={onUpload} reports={reports} /></div>
          </div>
        </section>
      </div>
      </div>
    </div>
    <button aria-label="Upload a new report" className="tap absolute bottom-24 right-5 grid h-14 w-14 place-items-center rounded-full bg-accent text-accent-foreground shadow-float md:hidden" onClick={onUpload} type="button"><Plus className="h-6 w-6" strokeWidth={2.6} /></button>
  </>;
}

function ProfileScreen({ user, onEdit, onOpenInsights, onOpenPlans, onOpenSettings, onSignOut, t }) {
  const [smsOn, setSmsOn] = useState(true); const [emailOn, setEmailOn] = useState(false);
  const quota = user.chatQuota;
  const planLabel = user.subscriptionPlan === "free" ? "Free" : user.subscriptionPlan === "plus" ? "Plus" : "Family";
  return <><ScreenHeader subtitle={t("profile.subtitle")} title={t("profile.title")} /><div className="space-y-4 px-5 md:px-8 lg:grid lg:grid-cols-2 lg:items-start lg:gap-5 lg:space-y-0 lg:px-10">
    <div className="space-y-4">
    <div className="surface rounded-3xl p-5"><div className="flex items-center gap-3">{user.avatarDataUrl ? <img alt="" className="h-13 w-13 shrink-0 rounded-2xl object-cover ring-1 ring-border" src={user.avatarDataUrl} /> : <span className="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-primary-soft text-[16px] font-extrabold text-primary">{initialsOf(user.name)}</span>}<div className="min-w-0"><p className="truncate text-[16px] font-extrabold">{user.name}</p><p className="truncate text-[12.5px] text-muted-foreground">{user.phoneMasked} · Pune, Maharashtra</p></div></div><button className="tap mt-4 flex w-full items-center justify-between rounded-2xl bg-muted px-4 py-3 text-[13px] font-bold" onClick={onEdit} type="button">{t("profile.edit")} <ChevronRight className="h-4 w-4" /></button></div>

    <button className="tap flex w-full items-center gap-3 rounded-3xl border border-primary/20 bg-primary-soft p-4 text-left shadow-card" onClick={onOpenPlans} type="button"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground"><CreditCard className="h-4.5 w-4.5" /></span><span className="min-w-0 flex-1"><span className="block text-[13.5px] font-extrabold text-primary">{t("profile.plan")}: {planLabel}</span><span className="block truncate text-[11.5px] text-primary/80">{quota?.unlimited ? (quota.sponsoredByLab ? "Included with your lab package" : "Unlimited assistant questions") : `${quota?.remaining ?? 0} ${t("chat.freeLeft")}`}</span></span><ChevronRight className="h-4 w-4 shrink-0 text-primary" /></button>

    <div className="surface rounded-3xl p-2"><SettingToggle icon={BellRing} label="SMS test reminders" note="3 days before due date" on={smsOn} onChange={setSmsOn} /><SettingToggle icon={Globe} label="Email summaries" note="After every new report" on={emailOn} onChange={setEmailOn} /><button className="tap flex w-full items-center gap-3 rounded-2xl px-3 py-3.5 text-left" onClick={onOpenSettings} type="button"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground"><Languages className="h-4 w-4" /></span><span className="min-w-0 flex-1"><span className="block truncate text-[13.5px] font-bold">{t("profile.language")} & {t("profile.appearance").toLowerCase()}</span><span className="block truncate text-[11.5px] text-muted-foreground">Choose your language and theme</span></span><ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" /></button></div>

    <button className="tap surface flex w-full items-center gap-3 rounded-3xl p-4 text-left" onClick={onOpenInsights} type="button"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"><FlaskConical className="h-4 w-4" /></span><span className="min-w-0 flex-1"><span className="block text-[13.5px] font-bold">Lab insights</span><span className="block truncate text-[11.5px] text-muted-foreground">For verified lab & hospital partners</span></span><ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" /></button>
    </div>
    <div className="space-y-4">
    <div className="surface rounded-3xl p-5"><p className="flex items-center gap-2 text-[13.5px] font-extrabold"><FileLock2 className="h-4 w-4 text-primary" /> Consent on record</p><p className="mt-1.5 text-[12px] leading-relaxed text-muted-foreground">“I consent to AI-based analysis of my uploaded health reports.” Recorded {formatDate(user.consentTimestamp ?? user.createdAt)}.</p></div>
    <button className="tap flex w-full items-center gap-3 rounded-3xl border border-destructive/25 bg-destructive-soft p-4 text-left" onClick={() => window.alert("Please contact Swasthya AI support to securely verify and erase your account data.")} type="button"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-destructive text-destructive-foreground"><Trash2 className="h-4.5 w-4.5" /></span><span className="min-w-0"><span className="block text-[13.5px] font-extrabold text-destructive">Delete all my data</span><span className="block text-[11.5px] text-destructive/85">Reports, files and profile erased permanently</span></span></button>
    <Disclaimer />
    <button className="tap flex w-full items-center justify-center gap-2 rounded-2xl border border-input bg-card py-3 text-[13px] font-bold text-muted-foreground" onClick={onSignOut} type="button"><LogOut className="h-4 w-4" /> {t("profile.signOut")}</button>
    </div>
  </div></>;
}

function SettingToggle({ icon: Icon, label, note, on, onChange }) { return <div className="flex items-center gap-3 px-3 py-3.5"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-muted text-muted-foreground"><Icon className="h-4 w-4" /></span><div className="min-w-0 flex-1"><p className="truncate text-[13.5px] font-bold">{label}</p><p className="truncate text-[11.5px] text-muted-foreground">{note}</p></div><button aria-label={`Turn ${label} ${on ? "off" : "on"}`} className={`relative h-5 w-9 shrink-0 rounded-full transition ${on ? "bg-primary" : "bg-input"}`} onClick={() => onChange(!on)} type="button"><span className={`absolute top-0.5 h-4 w-4 rounded-full bg-card shadow-sm transition ${on ? "left-[18px]" : "left-0.5"}`} /></button></div>; }

// Language and theme, plus the profile picture — the three settings a patient
// is most likely to change after onboarding.
function SettingsScreen({ language, onBack, onUpdated, t, token, user }) {
  const dispatch = useAppDispatch();
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function patch(body) {
    setError(""); setIsSaving(true);
    try {
      const result = await apiRequest("/users/me", { method: "PATCH", token, body });
      onUpdated(result.user);
      return result.user;
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "That change could not be saved.");
      return null;
    } finally { setIsSaving(false); }
  }

  async function changeLanguage(code) {
    // Update the local preference first so the interface switches instantly,
    // even if the network round trip is slow.
    dispatch(languageChanged(code));
    await patch({ language: code });
  }

  return <>
    <ScreenHeader onBack={onBack} subtitle="Language, theme, and your profile picture" title="App settings" />
    <div className="space-y-4 px-5 md:px-8 lg:px-10">
      <div className="mx-auto max-w-[860px] space-y-4">
        <div className="surface rounded-3xl p-5">
          <AvatarUploader isSaving={isSaving} onChange={(avatarDataUrl) => patch({ avatarDataUrl })} user={user} />
        </div>
        <LanguageCard isSaving={isSaving} language={language} onChange={changeLanguage} title={t("profile.language")} />
        <AppearanceCard title={t("profile.appearance")} />
        <div className="grid gap-3 sm:grid-cols-2">
          <PhotoCard className="h-36" image={FEATURE_IMAGES.assistant} overlay>
            <div className="px-4 pb-3 pt-24"><p className="flex items-center gap-1.5 text-[13px] font-extrabold text-white"><Palette className="h-3.5 w-3.5" /> Built for every screen</p><p className="text-[11px] text-white/80">Phone, tablet, and desktop layouts</p></div>
          </PhotoCard>
          <PhotoCard className="h-36" image={FEATURE_IMAGES.reports} overlay>
            <div className="px-4 pb-3 pt-24"><p className="text-[13px] font-extrabold text-white">Reports stay encrypted</p><p className="text-[11px] text-white/80">Only you can open them</p></div>
          </PhotoCard>
        </div>
        {error && <p className="rounded-2xl bg-destructive-soft px-4 py-3 text-[12px] text-destructive" role="alert">{error}</p>}
      </div>
    </div>
  </>;
}

function PlansScreen({ onBack, onUpdated, token, user }) {
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  async function choose(plan) {
    setError(""); setIsSaving(true);
    try {
      const result = await apiRequest("/users/me/subscription", { method: "POST", token, body: { plan } });
      onUpdated(result.user);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "The plan could not be changed.");
    } finally { setIsSaving(false); }
  }

  return <>
    <ScreenHeader onBack={onBack} subtitle="Three free assistant questions are included with every account" title="Plans" tone="clinical" />
    <div className="px-5 pt-4 md:px-8 lg:px-10">
      <div className="mx-auto max-w-[960px]">
        <PlanCards currentPlan={user.subscriptionPlan} error={error} isSaving={isSaving} onChoose={choose} />
        <div className="surface mt-4 rounded-3xl p-5">
          <p className="flex items-center gap-2 text-[13.5px] font-extrabold"><FlaskConical className="h-4 w-4 text-primary" /> Run a lab or a LIMS?</p>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted-foreground">Swasthya AI is also sold to labs as a per-seat add-on to existing health packages, so your patients get report explanations included with their check-up. Partner accounts are provisioned through the LIMS API.</p>
        </div>
      </div>
    </div>
  </>;
}

function ProfileEditor({ token, user, onBack, onUpdated }) {
  const [name, setName] = useState(user.name ?? ""); const [age, setAge] = useState(user.age?.toString() ?? ""); const [gender, setGender] = useState(capitalize(user.gender)); const [error, setError] = useState(""); const [isSaving, setIsSaving] = useState(false);
  async function save(event) { event.preventDefault(); setError(""); setIsSaving(true); try { const result = await apiRequest("/users/me", { method: "PATCH", token, body: { name, age: Number(age), gender: gender.toLowerCase(), consentGiven: user.consentGiven } }); onUpdated(result.user); } catch (requestError) { setError(requestError instanceof Error ? requestError.message : "Could not update your profile."); } finally { setIsSaving(false); } }
  return <form className="flex min-h-screen flex-col sm:min-h-[812px] md:min-h-full" onSubmit={save}><ScreenHeader onBack={onBack} subtitle="Age and gender decide which reference ranges your report is compared against." title="A few details" /><div className="flex-1 px-5 md:px-8"><div className="surface rounded-3xl p-5 md:mx-auto md:max-w-[720px] md:p-7"><EditorField label="Full name"><input className="mt-2 h-12 w-full rounded-2xl border border-input bg-background px-3 text-[15px] font-semibold outline-none shadow-sm focus:border-ring" onChange={(event) => setName(event.target.value)} value={name} /></EditorField><EditorField className="mt-4" label="Age"><input className="mt-2 h-12 w-full rounded-2xl border border-input bg-background px-3 text-[15px] font-semibold outline-none shadow-sm focus:border-ring" inputMode="numeric" onChange={(event) => setAge(event.target.value.replace(/\D/g, "").slice(0, 3))} value={age} /></EditorField><div className="mt-4"><p className="text-[12px] font-semibold text-muted-foreground">Gender</p><div className="mt-2 grid grid-cols-3 gap-2">{["Female", "Male", "Other"].map((option) => <button className={`tap rounded-2xl border px-2 py-3 text-[13px] font-bold ${gender === option ? "border-primary bg-primary-soft text-primary" : "border-input bg-background text-muted-foreground"}`} key={option} onClick={() => setGender(option)} type="button">{option}</button>)}</div></div></div><p className="mt-4 px-1 text-[11.5px] leading-relaxed text-muted-foreground md:mx-auto md:max-w-[720px]">Your name and number are encrypted at rest. Swasthya AI stores only what is needed to read your reports.</p>{error && <p className="mt-4 rounded-2xl bg-destructive-soft p-3 text-[12px] text-destructive md:mx-auto md:max-w-[720px]">{error}</p>}</div><div className="px-5 pb-8 pt-4 md:mx-auto md:w-full md:max-w-[760px]"><button className="tap h-13 w-full rounded-2xl bg-primary text-[15px] font-bold text-primary-foreground disabled:opacity-50" disabled={isSaving || !name || !age || !gender} type="submit">{isSaving ? "Saving…" : "Save details"}</button></div></form>;
}

function EditorField({ label, className = "", children }) { return <label className={`block text-[12px] font-semibold text-muted-foreground ${className}`}>{label}{children}</label>; }
function PartnerAccessScreen({ onBack }) { return <><ScreenHeader onBack={onBack} subtitle="Available to verified lab and hospital accounts" title="Lab insights" /><div className="px-5 md:px-8"><div className="surface rounded-3xl p-6 text-center md:mx-auto md:max-w-[720px] md:p-10"><span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-primary-soft text-primary"><LockKeyhole className="h-5 w-5" /></span><h2 className="mt-4 text-[15px] font-extrabold md:text-[18px]">Partner access only</h2><p className="mx-auto mt-2 max-w-[34rem] text-[12.5px] leading-relaxed text-muted-foreground md:text-[13.5px]">Your patient account remains private. Aggregate lab insights are available only to authorised administrators.</p></div></div></>; }
function capitalize(value) { return value ? `${value[0].toUpperCase()}${value.slice(1)}` : "—"; }
function formatShortDate(value) { const date = new Date(value); return `${String(date.getDate()).padStart(2, "0")} ${date.toLocaleString("en-US", { month: "short" })}`; }

export { DashboardPage };
