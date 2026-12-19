"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { ArrowRight, MailCheck, Check } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import { fmt } from "@/lib/i18n";
import { waitlistConsentLabel } from "@/lib/leads";
import BrainCanvas from "./BrainCanvas";

/**
 * Warteliste für Solvomind (Wunsch vom 07.12.2026: Interesse messen, bevor
 * Solvomind in die Cloud kommt). Ersetzt auf der Produktseite den Schlussblock.
 *
 * Läuft über den bestehenden Lead-Dienst (leads-service/, Slug „warteliste“):
 * Double-Opt-in per Bestätigungsmail, Einwilligungstext wird mitgespeichert,
 * Ali sieht Zahl und Einträge im Dashboard unter /leads.
 */
const INPUT =
  "h-11 w-full rounded-[10px] border border-line-2 bg-bg px-3.5 text-[15px] text-fg outline-none transition-colors placeholder:text-muted-2 focus:border-accent";

export default function Waitlist({ t, locale }: { t: Dict["waitlist"]; locale: Locale }) {
  const id = useId();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState<{ email: string; confirmed: boolean } | null>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? "").trim();
    if (f.get("consent") !== "on") return setError(t.errConsent);
    setBusy(true);
    setError("");
    try {
      const r = await fetch("/api/leads/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          company: f.get("company"),
          consent: true,
          lang: locale,
          website: f.get("website"),
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (r.ok) return setDone({ email, confirmed: data.confirmed === true });
      setError(
        data.error === "email" ? t.errEmail : data.error === "consent" ? t.errConsent : data.error === "rate" ? t.errRate : t.errGeneric,
      );
    } catch {
      setError(t.errOffline);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section
      id="warteliste"
      aria-labelledby={`${id}-h`}
      className="relative overflow-hidden bg-[radial-gradient(70%_60%_at_50%_40%,#111316_0%,#0b0c0e_70%)] pb-[130px] pt-0"
    >
      <BrainCanvas variant="wheel" className="mx-auto h-[min(460px,85vw)] w-[min(620px,100%)]" />
      <div className="wrap relative -mt-6">
        <div className="text-center">
          <span className="eyebrow rv">{t.eyebrow}</span>
          <h2 id={`${id}-h`} className="h2 rv mx-auto mt-[18px] !max-w-[1136px]" style={{ ["--d" as string]: ".06s" }}>
            {t.title}
          </h2>
          <p className="lead rv mt-5" style={{ ["--d" as string]: ".12s" }}>{t.sub}</p>
        </div>

        <div
          className="rv relative mx-auto mt-9 max-w-[580px] overflow-hidden rounded-[20px] border border-line-2 bg-surface px-5 py-6 text-left shadow-[0_30px_80px_-40px_rgba(0,0,0,.8)] md:px-8 md:py-8"
          style={{ ["--d" as string]: ".18s" }}
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_100%_at_0%_0%,rgba(164,230,58,0.10),transparent_60%)]" />

          {done ? (
            <div className="relative text-center" role="status">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[rgba(164,230,58,0.14)] text-accent">
                {done.confirmed ? <Check size={22} aria-hidden /> : <MailCheck size={22} aria-hidden />}
              </span>
              <h3 ref={doneRef} tabIndex={-1} className="mt-4 text-[22px] font-bold leading-tight tracking-[-0.025em] outline-none">
                {done.confirmed ? t.doneTitle : t.sentTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-[440px] text-[15px] leading-[1.6] text-muted">
                {done.confirmed ? t.doneText : fmt(t.sentText, { email: done.email })}
              </p>
              {!done.confirmed && <p className="mt-3 text-[13px] text-muted-2">{t.sentHint}</p>}
            </div>
          ) : (
            <form onSubmit={submit} className="relative">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor={`${id}-email`} className="mb-1.5 block text-[13px] font-semibold text-fg/90">
                    {t.email}
                  </label>
                  <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={254}
                    placeholder={t.emailPh}
                    className={INPUT}
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-company`} className="mb-1.5 block text-[13px] font-semibold text-fg/90">
                    {t.company} <span className="font-normal text-muted-2">({t.optional})</span>
                  </label>
                  <input
                    id={`${id}-company`}
                    name="company"
                    type="text"
                    autoComplete="organization"
                    maxLength={120}
                    placeholder={t.companyPh}
                    className={INPUT}
                  />
                </div>
              </div>

              {/* Honeypot gegen Bots: für Menschen unsichtbar */}
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website <input name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="mt-4 flex items-start gap-3">
                <input
                  id={`${id}-consent`}
                  name="consent"
                  type="checkbox"
                  aria-required
                  onChange={() => error === t.errConsent && setError("")}
                  className="mt-[3px] h-[18px] w-[18px] flex-none cursor-pointer rounded"
                  style={{ accentColor: "var(--accent)" }}
                />
                <p className="text-[13px] leading-[1.55] text-muted">
                  <label htmlFor={`${id}-consent`} className="cursor-pointer">
                    {waitlistConsentLabel(locale)}
                  </label>{" "}
                  <a href={`/${locale}/datenschutz`} className="underline underline-offset-2 hover:text-fg">
                    {t.privacy}
                  </a>
                </p>
              </div>

              <p role="alert" aria-live="polite" className="mt-3 text-[14px] text-[#F5A524] empty:hidden">
                {error}
              </p>

              <button type="submit" disabled={busy} className="btn btn-primary mt-5 h-12 w-full disabled:opacity-60">
                {busy ? t.busy : t.button}
                {!busy && <ArrowRight size={16} aria-hidden />}
              </button>
              <p className="mt-3 text-center text-[12px] text-muted-2">{t.foot}</p>
            </form>
          )}
        </div>

        <p className="rv mt-7 text-center text-[15px] text-muted" style={{ ["--d" as string]: ".24s" }}>
          {t.demo}{" "}
          <a href="#kontakt" className="font-semibold text-fg underline underline-offset-4 hover:text-accent">
            {t.demoCta}
          </a>
        </p>
      </div>
    </section>
  );
}
