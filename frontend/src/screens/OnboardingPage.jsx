import { ShieldCheck } from "lucide-react";
import { useState } from "react";

import { PatientShell } from "../components/layout/PatientShell";
import { ScreenHeader } from "../components/ScreenHeader";
import {
  AiExplainsArt,
  RemindersArt,
  ScanReportArt,
} from "../components/illustrations";
import { useAppDispatch } from "../hooks";
import { apiRequest } from "../lib/api";
import { signedOut, userUpdated } from "../store";

const genders = ["Female", "Male", "Other"];

const slides = [
  {
    Art: ScanReportArt,
    title: "Scan your report",
    body: "Snap a photo or upload a PDF of any pathology report. Swasthya AI reads it securely for you.",
  },
  {
    Art: AiExplainsArt,
    title: "Understand it simply",
    body: "AI explains every value in plain language across Allopathy and five AYUSH systems of care.",
  },
  {
    Art: RemindersArt,
    title: "Stay on track, stay private",
    body: "Get gentle reminders for follow-up tests. Your data is encrypted and yours to delete anytime.",
  },
];

function OnboardingPage({ token, user }) {
  const dispatch = useAppDispatch();
  const isPatient = user.role === "patient";
  // Patients see the welcome carousel first; admins jump straight to details.
  const [stage, setStage] = useState(isPatient ? "welcome" : "details");
  const [slide, setSlide] = useState(0);
  const [name, setName] = useState(user.name ?? "");
  const [email, setEmail] = useState(user.email ?? "");
  const [age, setAge] = useState(user.age?.toString() ?? "");
  const [gender, setGender] = useState(user.gender ? `${user.gender[0].toUpperCase()}${user.gender.slice(1)}` : "");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const ready = name.trim().length > 1 && (!isPatient || (age !== "" && gender !== ""));

  async function submitProfile(event) {
    event.preventDefault(); setError(""); setIsSubmitting(true);
    try {
      const result = await apiRequest("/users/me", {
        method: "PATCH", token,
        body: isPatient
          ? { name, age: Number(age), gender: gender.toLowerCase(), consentGiven: user.consentGiven }
          : { name, email: email || null },
      });
      dispatch(userUpdated(result.user));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not save your profile.");
    } finally { setIsSubmitting(false); }
  }

  if (stage === "welcome") {
    const { Art, title, body } = slides[slide];
    const isLast = slide === slides.length - 1;
    return (
      <PatientShell bottomNav={false}>
        <div className="relative flex min-h-screen flex-col sm:min-h-[812px] md:min-h-[38rem] lg:min-h-[40rem]">
          <div className="flex justify-end px-5 pt-6 md:absolute md:inset-x-0 md:top-0 md:z-10 md:px-8 md:pt-8">
            <button className="text-[13px] font-semibold text-muted-foreground" onClick={() => setStage("details")} type="button">Skip</button>
          </div>
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center md:grid md:grid-cols-[1.08fr_0.92fr] md:gap-10 md:px-14 md:text-left lg:px-20">
            <div key={slide} className="animate-pop w-full max-w-[280px] md:mx-auto md:max-w-[380px]">
              <Art className="mx-auto h-52 w-full md:h-[300px]" />
            </div>
            <div className="md:pb-24">
              <h1 key={`t-${slide}`} className="animate-slide-up mt-8 text-[24px] font-extrabold tracking-tight md:mt-0 md:text-[32px]">{title}</h1>
              <p key={`b-${slide}`} className="animate-slide-up mt-3 max-w-[19rem] text-[14px] leading-relaxed text-muted-foreground md:max-w-[28rem] md:text-[15px]">{body}</p>
            </div>
          </div>
          <div className="px-8 pb-10 pt-4 md:absolute md:bottom-12 md:left-[55%] md:right-14 md:p-0 lg:left-[56%] lg:right-20">
            <div className="mb-6 flex justify-center gap-2" role="tablist" aria-label="Onboarding progress">
              {slides.map((_, index) => (
                <span
                  key={index}
                  className={`h-2 rounded-full transition-all ${index === slide ? "w-6 bg-primary" : "w-2 bg-input"}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              {slide > 0 && (
                <button className="tap h-13 flex-1 rounded-2xl border border-input bg-card text-[15px] font-bold text-muted-foreground" onClick={() => setSlide((s) => s - 1)} type="button">Back</button>
              )}
              <button
                className="tap h-13 flex-[2] rounded-2xl bg-primary text-[15px] font-bold text-primary-foreground"
                onClick={() => (isLast ? setStage("details") : setSlide((s) => s + 1))}
                type="button"
              >
                {isLast ? "Get started" : "Next"}
              </button>
            </div>
          </div>
        </div>
      </PatientShell>
    );
  }

  return (
    <PatientShell bottomNav={false}>
      <form className="flex min-h-screen flex-col sm:min-h-[812px] md:min-h-[38rem] lg:min-h-[40rem]" onSubmit={submitProfile}>
        <ScreenHeader backTo="/" onBack={() => (isPatient ? setStage("welcome") : dispatch(signedOut()))} subtitle={isPatient ? "Age and gender decide which reference ranges your report is compared against." : "Add the details used to identify your administrator account."} title="A few details" />
        <div className="flex-1 px-5 md:px-8">
          <div className="animate-slide-up rounded-3xl border border-border bg-card p-5 shadow-card md:mx-auto md:max-w-[720px] md:p-7">
            <Field label="Full name"><input className="mt-2 h-12 w-full rounded-2xl border border-input bg-background px-3 text-[15px] font-semibold outline-none shadow-sm focus:border-ring" maxLength={100} onChange={(event) => setName(event.target.value)} placeholder="Aditi Kulkarni" required value={name} /></Field>
            {!isPatient && <Field className="mt-4" label="Email address"><input className="mt-2 h-12 w-full rounded-2xl border border-input bg-background px-3 text-[15px] font-semibold outline-none shadow-sm focus:border-ring" onChange={(event) => setEmail(event.target.value)} type="email" value={email} /></Field>}
            {isPatient && <>
              <Field className="mt-4" label="Age"><input className="mt-2 h-12 w-full rounded-2xl border border-input bg-background px-3 text-[15px] font-semibold outline-none shadow-sm focus:border-ring" inputMode="numeric" maxLength={3} onChange={(event) => setAge(event.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="34" required value={age} /></Field>
              <div className="mt-4"><p className="text-[12px] font-semibold text-muted-foreground">Gender</p><div className="mt-2 grid grid-cols-3 gap-2">{genders.map((option) => <button className={`tap rounded-2xl border px-2 py-3 text-[13px] font-bold ${gender === option ? "border-primary bg-primary-soft text-primary" : "border-input bg-background text-muted-foreground"}`} key={option} onClick={() => setGender(option)} type="button">{option}</button>)}</div></div>
            </>}
          </div>
          <p className="mt-4 flex items-start gap-2 px-1 text-[11.5px] leading-relaxed text-muted-foreground md:mx-auto md:max-w-[720px]"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />Your name and number are encrypted at rest. Swasthya AI stores only what is needed to read your reports, and you can erase everything from Profile at any time.</p>
          {error && <p className="mt-4 rounded-2xl bg-destructive-soft px-4 py-3 text-[12px] text-destructive md:mx-auto md:max-w-[720px]" role="alert">{error}</p>}
        </div>
        <div className="px-5 pb-8 pt-4 md:mx-auto md:w-full md:max-w-[768px] md:px-6"><button className="tap h-13 w-full rounded-2xl bg-primary text-[15px] font-bold text-primary-foreground disabled:opacity-50" disabled={!ready || isSubmitting} type="submit">{isSubmitting ? "Saving…" : "Continue to dashboard"}</button></div>
      </form>
    </PatientShell>
  );
}

function Field({ label, className = "", children }) { return <label className={`block text-[12px] font-semibold text-muted-foreground ${className}`}>{label}{children}</label>; }

export { OnboardingPage };
