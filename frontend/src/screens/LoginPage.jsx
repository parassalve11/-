"use client";

import { BellRing, FileText, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { useState } from "react";

import { PatientShell } from "../components/layout/PatientShell";
import { PhotoCard } from "../components/media/PhotoCard";
import { Wordmark } from "../components/Brand";
import { useAppDispatch } from "../hooks";
import { apiRequest } from "../lib/api";
import { AUTH_IMAGES } from "../lib/images";
import { sessionEstablished } from "../store";

function LoginPage() {
  const dispatch = useAppDispatch();
  const [step, setStep] = useState("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [consentGiven, setConsentGiven] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const phoneValid = phone.length === 10;
  const formattedPhone = `+91${phone}`;

  async function sendOtp(event) {
    event.preventDefault();
    setError("");
    if (!phoneValid || !consentGiven) return;
    setIsSubmitting(true);
    try {
      await apiRequest("/auth/send-otp", { method: "POST", body: { phone: formattedPhone } });
      setStep("otp");
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not send the OTP.");
    } finally { setIsSubmitting(false); }
  }

  async function verifyOtp(event) {
    event.preventDefault();
    setError("");
    if (otp.length !== 6) return;
    setIsSubmitting(true);
    try {
      const result = await apiRequest("/auth/verify-otp", { method: "POST", body: { phone: formattedPhone, otp } });
      let nextUser = result.user;
      if (nextUser.role === "patient" && consentGiven && !nextUser.consentGiven) {
        nextUser = (await apiRequest("/users/me", { method: "PATCH", token: result.token, body: { consentGiven: true } })).user;
      }
      dispatch(sessionEstablished({ token: result.token, user: nextUser }));
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Could not verify the OTP.");
    } finally { setIsSubmitting(false); }
  }

  const [hero, lab, wellbeing] = AUTH_IMAGES;

  return (
    <PatientShell bottomNav={false}>
      <div className="flex min-h-screen flex-col sm:min-h-[812px] md:grid md:min-h-[38rem] md:grid-cols-[1.08fr_0.92fr] lg:min-h-[40rem]">
        {/* The hero photo sits under the gradient rather than beside it, so the
            panel keeps its brand colour even when the CDN image never arrives. */}
        <div className="gradient-clinical relative isolate overflow-hidden px-6 pb-10 pt-14 text-primary-foreground md:flex md:flex-col md:justify-center md:px-8 md:pb-14 md:pt-14 lg:px-12 xl:px-16">
          <PhotoCard
            className="absolute inset-0 -z-10"
            image={hero}
            imageClassName="opacity-25 mix-blend-luminosity"
            rounded=""
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-transparent via-transparent to-black/25" />

          <div className="inline-flex self-start items-center gap-2 rounded-full bg-primary-foreground/15 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] backdrop-blur"><ShieldCheck className="h-3.5 w-3.5" /> DPDP-compliant</div>
          <h1 className="mt-5 flex flex-wrap items-center gap-x-3 text-[34px] font-extrabold leading-[1.05] tracking-tight md:text-[42px] lg:text-[48px]">
            Swasthya
            <span className="rounded-xl bg-primary-foreground/20 px-2.5 py-0.5 text-[26px] tracking-[0.04em] backdrop-blur md:text-[32px] lg:text-[36px]">AI</span>
          </h1>
          <p className="mt-1 font-marathi text-[15px] text-primary-foreground/80 md:text-[17px]">तुमचा रिपोर्ट, सोप्या भाषेत</p>
          <p className="mt-4 max-w-[19rem] text-[13.5px] leading-relaxed text-primary-foreground/85 md:max-w-[28rem] md:text-[15px]">Upload a pathology or sonography report and understand it in your own language — across Allopathy and five AYUSH systems.</p>

          <div className="mt-6 flex gap-2 md:mt-9 md:gap-3">
            {[{ icon: FileText, label: "Scan report" }, { icon: Sparkles, label: "AI explains" }, { icon: BellRing, label: "Test reminder" }].map(({ icon: Icon, label }) => (
              <div className="flex-1 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-3 backdrop-blur md:p-4" key={label}><Icon className="h-4 w-4" /><p className="mt-2 text-[11px] font-semibold leading-tight md:text-[12px]">{label}</p></div>
            ))}
          </div>

          <div className="mt-6 hidden gap-3 md:grid md:grid-cols-2">
            <PhotoCard className="h-24 lg:h-28" image={lab} overlay rounded="rounded-2xl">
              <p className="px-3 pb-2 pt-[4.25rem] text-[11px] font-bold text-white lg:pt-[5.25rem]">NABL-grade lab reports</p>
            </PhotoCard>
            <PhotoCard className="h-24 lg:h-28" image={wellbeing} overlay rounded="rounded-2xl">
              <p className="px-3 pb-2 pt-[4.25rem] text-[11px] font-bold text-white lg:pt-[5.25rem]">Diet you can actually follow</p>
            </PhotoCard>
          </div>
        </div>

        <div className="flex-1 rounded-t-[2rem] bg-background px-6 pb-10 pt-7 md:flex md:items-center md:rounded-none md:px-8 md:py-12 lg:px-10 xl:px-14">
          {step === "phone" ? (
            <form className="animate-fade-in w-full md:mx-auto md:max-w-[420px]" onSubmit={sendOtp}>
              <div className="mb-6 md:hidden"><Wordmark /></div>
              <h2 className="text-lg font-bold tracking-tight md:text-[22px]">Sign in with your mobile number</h2>
              <p className="mt-1 text-[13px] text-muted-foreground">We&apos;ll send a 6-digit OTP. No passwords to remember.</p>
              <div className="mt-6">
                <label className="text-[12px] font-semibold text-muted-foreground" htmlFor="phone">Mobile number</label>
                <div className="mt-2 flex items-center gap-2 rounded-2xl border border-input bg-card px-4 py-1 shadow-sm focus-within:border-ring">
                  <Phone className="h-4 w-4 shrink-0 text-muted-foreground" /><span className="text-sm font-semibold text-muted-foreground">+91</span>
                  <input autoComplete="tel-national" className="h-9 min-w-0 flex-1 border-0 bg-transparent px-0 text-base font-semibold outline-none placeholder:text-muted-foreground/60" id="phone" inputMode="numeric" maxLength={10} onChange={(event) => setPhone(event.target.value.replace(/\D/g, ""))} placeholder="98765 43210" required value={phone} />
                </div>
              </div>
              <label className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-muted p-4">
                <input checked={consentGiven} className="mt-0.5 h-4 w-4 shrink-0 appearance-none rounded-full border border-primary bg-card checked:bg-primary" onChange={(event) => setConsentGiven(event.target.checked)} required type="checkbox" />
                <span className="text-[12.5px] leading-relaxed text-muted-foreground">I consent to AI-based analysis of my uploaded health reports.<span className="mt-1 block text-[11px]">Stored with a timestamp. You can delete your data anytime.</span></span>
              </label>
              {error && <p className="mt-4 rounded-2xl bg-destructive-soft px-4 py-3 text-[12px] text-destructive" role="alert">{error}</p>}
              <button className="tap mt-6 h-13 w-full rounded-2xl bg-primary text-[15px] font-bold text-primary-foreground disabled:opacity-50" disabled={!phoneValid || !consentGiven || isSubmitting} type="submit">{isSubmitting ? "Sending…" : "Send OTP"}</button>
            </form>
          ) : (
            <form className="animate-fade-in w-full md:mx-auto md:max-w-[420px]" onSubmit={verifyOtp}>
              <h2 className="text-lg font-bold tracking-tight md:text-[22px]">Enter the 6-digit code</h2>
              <p className="mt-1 text-[13px] text-muted-foreground">Sent to +91 {phone.slice(0, 5)} {phone.slice(5)}</p>
              <div className="relative mt-7">
                <div aria-hidden className="flex justify-center gap-2 max-[359px]:gap-1.5">{Array.from({ length: 6 }).map((_, index) => <span className={`grid h-13 w-11 place-items-center rounded-xl border border-input bg-card text-lg font-bold max-[359px]:w-10 ${otp.length === index ? "border-primary ring-2 ring-primary/15" : ""}`} key={index}>{otp[index] ?? ""}</span>)}</div>
                <input aria-label="6-digit verification code" autoComplete="one-time-code" className="absolute inset-0 h-full w-full opacity-0" inputMode="numeric" maxLength={6} onChange={(event) => setOtp(event.target.value.replace(/\D/g, ""))} value={otp} />
              </div>
              <p className="mt-4 text-center text-[12px] text-muted-foreground">Didn&apos;t get it? <button className="font-semibold text-primary" onClick={() => setStep("phone")} type="button">Resend OTP</button></p>
              {error && <p className="mt-4 rounded-2xl bg-destructive-soft px-4 py-3 text-[12px] text-destructive" role="alert">{error}</p>}
              <button className="tap mt-7 h-13 w-full rounded-2xl bg-primary text-[15px] font-bold text-primary-foreground disabled:opacity-50" disabled={otp.length !== 6 || isSubmitting} type="submit">{isSubmitting ? "Verifying…" : "Verify & continue"}</button>
              <button className="mt-2 w-full rounded-2xl py-2 text-[13px] font-semibold text-muted-foreground" onClick={() => { setStep("phone"); setOtp(""); setError(""); }} type="button">Change number</button>
            </form>
          )}
        </div>
      </div>
    </PatientShell>
  );
}

export { LoginPage };
