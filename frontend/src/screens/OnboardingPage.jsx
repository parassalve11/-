import { useState } from "react";

import { PatientShell } from "../components/layout/PatientShell";
import { ScreenHeader } from "../components/ScreenHeader";
import { useAppDispatch } from "../hooks";
import { apiRequest } from "../lib/api";
import { signedOut, userUpdated } from "../store";

const genders = ["Female", "Male", "Other"];

function OnboardingPage({ token, user }) {
  const dispatch = useAppDispatch();
  const isPatient = user.role === "patient";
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

  return (
    <PatientShell bottomNav={false}>
      <form className="flex min-h-screen flex-col sm:min-h-[812px]" onSubmit={submitProfile}>
        <ScreenHeader backTo="/" onBack={() => dispatch(signedOut())} subtitle={isPatient ? "Age and gender decide which reference ranges your report is compared against." : "Add the details used to identify your administrator account."} title="A few details" />
        <div className="flex-1 px-5">
          <div className="rounded-3xl border border-border bg-card p-5 shadow-card">
            <Field label="Full name"><input className="mt-2 h-12 w-full rounded-2xl border border-input bg-background px-3 text-[15px] font-semibold outline-none shadow-sm focus:border-ring" maxLength={100} onChange={(event) => setName(event.target.value)} placeholder="Aditi Kulkarni" required value={name} /></Field>
            {!isPatient && <Field className="mt-4" label="Email address"><input className="mt-2 h-12 w-full rounded-2xl border border-input bg-background px-3 text-[15px] font-semibold outline-none shadow-sm focus:border-ring" onChange={(event) => setEmail(event.target.value)} type="email" value={email} /></Field>}
            {isPatient && <>
              <Field className="mt-4" label="Age"><input className="mt-2 h-12 w-full rounded-2xl border border-input bg-background px-3 text-[15px] font-semibold outline-none shadow-sm focus:border-ring" inputMode="numeric" maxLength={3} onChange={(event) => setAge(event.target.value.replace(/\D/g, "").slice(0, 3))} placeholder="34" required value={age} /></Field>
              <div className="mt-4"><p className="text-[12px] font-semibold text-muted-foreground">Gender</p><div className="mt-2 grid grid-cols-3 gap-2">{genders.map((option) => <button className={`tap rounded-2xl border px-2 py-3 text-[13px] font-bold ${gender === option ? "border-primary bg-primary-soft text-primary" : "border-input bg-background text-muted-foreground"}`} key={option} onClick={() => setGender(option)} type="button">{option}</button>)}</div></div>
            </>}
          </div>
          <p className="mt-4 px-1 text-[11.5px] leading-relaxed text-muted-foreground">Your name and number are encrypted at rest. Swasthya stores only what is needed to read your reports, and you can erase everything from Profile at any time.</p>
          {error && <p className="mt-4 rounded-2xl bg-destructive-soft px-4 py-3 text-[12px] text-destructive" role="alert">{error}</p>}
        </div>
        <div className="px-5 pb-8 pt-4"><button className="tap h-13 w-full rounded-2xl bg-primary text-[15px] font-bold text-primary-foreground disabled:opacity-50" disabled={!ready || isSubmitting} type="submit">{isSubmitting ? "Saving…" : "Continue to dashboard"}</button></div>
      </form>
    </PatientShell>
  );
}

function Field({ label, className = "", children }) { return <label className={`block text-[12px] font-semibold text-muted-foreground ${className}`}>{label}{children}</label>; }

export { OnboardingPage };
