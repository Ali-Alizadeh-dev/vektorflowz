"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { MailCheck, Check } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import { fmt } from "@/lib/i18n";
import { waitlistConsentLabel } from "@/lib/leads";
import { GlassMark } from "./ui";

/**
 * Warteliste für Solvomind (Wunsch vom 07.12.2026: Interesse messen, bevor
 * Solvomind in die Cloud kommt). Ersetzt auf der Produktseite den Schlussblock.
 *
 * Läuft über den bestehenden Lead-Dienst (leads-service/, Slug „warteliste“):
 * Double-Opt-in per Bestätigungsmail, Einwilligungstext wird mitgespeichert,
 * Ali sieht Zahl und Einträge im Dashboard unter /leads.
 */
const INPUT =
  "h-11 w-full rounded-[10px] border border-line-2 bg-field px-3.5 text-[15px] text-fg transition-colors placeholder:text-muted-2 focus:border-accent";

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
      className="sec"
    >
      <div className="wrap grid items-start gap-x-16 gap-y-10 lg:grid-cols-2">
        <div>
          <h2 id={`${id}-h`} className="h2">{t.title}</h2>
          <p className="lead mt-5">{t.sub}</p>
          <p className="mt-6 text-[16px] text-muted">
            {t.demo} <a href="#kontakt" className="link">{t.demoCta}</a>
          </p>
        </div>

        <div className="relative isolate min-w-0">
          <GlassMark className="-right-6 -top-12 w-[190px] md:-right-12 md:-top-16 md:w-[280px]" />
          <div className="panel glass-float relative p-6 md:p-8">
            {done ? (
              <div className="relative text-center" role="status">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-accent-soft text-accent">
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
                  <p className="text-[13.5px] leading-[1.55] text-muted">
                    <label htmlFor={`${id}-consent`} className="cursor-pointer">
                      {waitlistConsentLabel(locale)}
                    </label>{" "}
                    <a href={`/${locale}/datenschutz`} className="underline underline-offset-2 hover:text-fg">
                      {t.privacy}
                    </a>
                  </p>
                </div>

                <p role="alert" aria-live="polite" className="mt-3 text-[14px] text-warn empty:hidden">
                  {error}
                </p>

                <button type="submit" disabled={busy} className="btn btn-primary mt-5 h-12 w-full disabled:opacity-60">
                  {busy ? t.busy : t.button}
                </button>
                <p className="mt-3 text-[13.5px] text-muted-2">{t.foot}</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
