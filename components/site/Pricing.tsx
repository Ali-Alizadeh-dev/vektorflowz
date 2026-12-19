"use client";

import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import { fmt } from "@/lib/i18n";
import { SectionHead } from "./ui";

/**
 * Preise für Solvomind (Vorgabe Ali, 18.12.2026; Aufbau pro Unternehmen mit
 * Personen nach dem Vorbild skilltreeos.ai/pricing).
 * Jährlich = 2 Monate geschenkt (10 × Monatspreis). Alle Preise netto zzgl. MwSt.
 * Credits verfallen nicht, auch die aus dem Abo nicht (Ali, 19.12.2026).
 * Buchen geht noch nicht: Knöpfe führen zur Warteliste (#warteliste), „Individuell“ zum Termin (#kontakt).
 */
const PLANS = {
  starter: { price: 80, included: 1, max: 4, extra: 12, credit: 25 },
  team: { price: 140, included: 5, max: 50, extra: 10, credit: 45 },
} as const;
/** KI-Guthaben in Euro, das jede weitere Person pro Monat mitbringt (auch `credit` oben ist in Euro). */
const EXTRA_CREDIT = 3;
/**
 * Guthaben zeigen wir in Credits (Ali, 19.12.2026, ersetzt Tokens). Gleicher Wert wie in Solvomind
 * (solveOS backend/src/solveos_backend/core/usage/credits.py, KOSTEN.md).
 */
const CREDITS_PER_EUR = 1_000;
const YEAR_MONTHS = 10;
const SLIDER_MAX = PLANS.team.max + 1;

type PlanId = keyof typeof PLANS;

/** Günstigstes passendes Abo für n Personen, sonst null (= Individuell). */
function fit(n: number): { id: PlanId; month: number; credit: number } | null {
  for (const id of ["starter", "team"] as const) {
    const p = PLANS[id];
    if (n <= p.max) {
      const more = Math.max(0, n - p.included);
      return { id, month: p.price + more * p.extra, credit: p.credit + more * EXTRA_CREDIT };
    }
  }
  return null;
}

export default function Pricing({ t, locale }: { t: Dict["pricing"]; locale: Locale }) {
  const [yearly, setYearly] = useState(false);
  const [n, setN] = useState(3);
  const nf = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const eur = (v: number) => nf.format(v);
  const per = yearly ? t.perYear : t.perMonth;
  const credits = (eurCredit: number) => fmt(t.credits, { n: (eurCredit * CREDITS_PER_EUR).toLocaleString(locale === "de" ? "de-DE" : "en-GB") });
  const amount = (v: number) => (yearly ? v * YEAR_MONTHS : v);
  const best = fit(n);

  return (
    <section id="preise" className="sec">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} />

        <div className="rv mt-10 flex flex-col items-center gap-3">
          <div className="cmp-toggle" data-on={yearly ? "1" : "0"} role="group" aria-label={t.billing}>
            <span className="cmp-toggle-thumb" aria-hidden />
            {[false, true].map((v) => (
              <button key={String(v)} type="button" onClick={() => setYearly(v)} aria-pressed={yearly === v}>
                {v ? t.yearly : t.monthly}
              </button>
            ))}
          </div>
          <span className={`text-[0.82rem] font-semibold transition-colors ${yearly ? "text-accent" : "text-muted-2"}`}>{t.yearlyHint}</span>
        </div>

        <div className="mt-10 grid gap-[18px] lg:grid-cols-3">
          {(["starter", "team"] as const).map((id, k) => {
            const p = PLANS[id];
            const c = t.plans[id];
            const hot = id === "team";
            const vars = {
              included: p.included,
              max: p.max,
              extra: `${eur(amount(p.extra))} ${per}`,
              extraCredit: credits(EXTRA_CREDIT),
              credit: credits(p.credit),
            };
            return (
              <article
                key={id}
                className={`panel rv relative flex flex-col p-7 ${hot ? "!border-[rgba(164,230,58,.6)] shadow-[0_30px_80px_-40px_rgba(164,230,58,.45)]" : ""}`}
                style={{ ["--d" as string]: `${k * 0.06}s` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="card-title">{c.name}</h3>
                  {hot && <span className="rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.08em] text-on-accent">{t.recommended}</span>}
                </div>
                <p className="mt-2 text-[0.95rem] leading-[1.5] text-muted">{c.desc}</p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-[2.6rem] font-bold leading-none tracking-[-0.04em]">{eur(amount(p.price))}</span>
                  <span className="text-[0.95rem] text-muted">{per}</span>
                </div>
                <p className="mt-2 text-[0.8rem] text-muted-2">{yearly ? fmt(t.yearlyNote, { full: eur(p.price * 12) }) : t.vat}</p>
                <a href="#warteliste" className={`btn mt-6 w-full ${hot ? "btn-primary" : "btn-ghost"}`}>
                  {t.cta} <ArrowRight size={15} />
                </a>
                <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[0.93rem] leading-[1.45]">
                  {c.features.map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <Check size={16} className="mt-[3px] flex-none text-accent" aria-hidden />
                      <span>{fmt(f, vars)}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}

          <article className="panel rv flex flex-col p-7" style={{ ["--d" as string]: ".12s" }}>
            <h3 className="card-title">{t.plans.custom.name}</h3>
            <p className="mt-2 text-[0.95rem] leading-[1.5] text-muted">{t.plans.custom.desc}</p>
            <div className="mt-6 flex items-baseline">
              <span className="text-[2rem] font-bold leading-[1.3] tracking-[-0.035em]">{t.plans.custom.price}</span>
            </div>
            <p className="mt-2 text-[0.8rem] text-muted-2">{t.plans.custom.note}</p>
            <a href="#kontakt" className="btn btn-light mt-6 w-full">
              {t.plans.custom.cta} <ArrowRight size={15} />
            </a>
            <ul className="mt-7 space-y-3 border-t border-line pt-6 text-[0.93rem] leading-[1.45]">
              {t.plans.custom.features.map((f) => (
                <li key={f} className="flex gap-2.5">
                  <Check size={16} className="mt-[3px] flex-none text-accent" aria-hidden />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <p className="rv mt-6 text-center text-[0.88rem] text-muted">{t.waitNote}</p>

        <div className="mt-12 grid gap-[18px] lg:grid-cols-[1.25fr_1fr]">
          {/* Rechner: Personen → günstigstes passendes Abo */}
          <div className="panel rv p-7">
            <b className="block text-[1.15rem] font-semibold tracking-[-0.015em]">{t.calc.title}</b>
            <div className="mt-6 flex items-center justify-between gap-4">
              <label htmlFor="preise-personen" className="text-[0.92rem] text-muted">{t.calc.label}</label>
              <output htmlFor="preise-personen" className="text-[1.05rem] font-semibold tabular-nums">
                {n >= SLIDER_MAX ? t.calc.over : fmt(n === 1 ? t.calc.one : t.calc.many, { n })}
              </output>
            </div>
            <input
              id="preise-personen"
              type="range"
              min={1}
              max={SLIDER_MAX}
              value={n}
              onChange={(e) => setN(Number(e.target.value))}
              className="mt-4 w-full accent-[#a4e63a]"
            />
            <div className="mt-1 flex justify-between text-[0.75rem] text-muted-2">
              <span>1</span>
              <span>{t.calc.over}</span>
            </div>

            <div className="mt-6 rounded-[14px] border border-line bg-surface-2 p-5" aria-live="polite">
              {best ? (
                <>
                  <span className="eyebrow !text-[11px]">{fmt(t.calc.plan, { plan: t.plans[best.id].name })}</span>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-[2rem] font-bold leading-none tracking-[-0.035em]">{eur(amount(best.month))}</span>
                    <span className="text-[0.92rem] text-muted">{per}</span>
                  </div>
                  <p className="mt-2 text-[0.88rem] text-muted">{fmt(t.calc.credit, { credit: credits(best.credit) })}</p>
                </>
              ) : (
                <>
                  <span className="eyebrow !text-[11px]">{fmt(t.calc.plan, { plan: t.plans.custom.name })}</span>
                  <p className="mt-2 text-[0.95rem]">{t.calc.custom}</p>
                  <a href="#kontakt" className="btn btn-light btn-sm mt-4">{t.plans.custom.cta}</a>
                </>
              )}
            </div>
            <p className="mt-3 text-[0.78rem] text-muted-2">{t.vat}</p>
          </div>

          <div className="grid gap-[18px]">
            {t.info.map(([h, p], k) => (
              <div key={h} className="panel rv p-7" style={{ ["--d" as string]: `${0.06 + k * 0.06}s` }}>
                <b className="block text-[1.05rem] font-semibold tracking-[-0.015em]">{h}</b>
                <p className="mt-2 text-[0.93rem] leading-[1.55] text-muted">{p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
