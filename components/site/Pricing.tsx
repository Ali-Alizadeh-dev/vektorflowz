"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import { fmt } from "@/lib/i18n";
import { SectionHead } from "./ui";

/**
 * Preise für Solvomind (Vorgabe Ali, 28.12.2026; Aufbau pro Unternehmen mit
 * Personen nach dem Vorbild skilltreeos.ai/pricing).
 * Jährlich = 2 Monate geschenkt (10 × Monatspreis). Alle Preise netto zzgl. MwSt.
 * Credits verfallen nicht, auch die aus dem Abo nicht (Ali, 19.12.2026).
 * Buchen geht noch nicht: Knöpfe führen zur Warteliste (#warteliste), „Individuell“ zum Termin (#kontakt).
 */
const PLANS = {
  starter: { price: 99, included: 1, max: 4, extra: 12, credit: 25 },
  team: { price: 179, included: 5, max: 10, extra: 10, credit: 45 },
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
  const nfGross = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB", { style: "currency", currency: "EUR" });
  const gross = (net: number) => nfGross.format((net * 119) / 100);
  const per = yearly ? t.perYear : t.perMonth;
  const credits = (eurCredit: number) => fmt(t.credits, { n: (eurCredit * CREDITS_PER_EUR).toLocaleString(locale === "de" ? "de-DE" : "en-GB") });
  const amount = (v: number) => (yearly ? v * YEAR_MONTHS : v);
  const best = fit(n);

  return (
    <section id="preise" className="sec">
      <div className="wrap">
        <SectionHead title={t.title} sub={t.sub} />

        <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
          <div className="cmp-toggle" data-on={yearly ? "1" : "0"} role="group" aria-label={t.billing}>
            <span className="cmp-toggle-thumb" aria-hidden />
            {[false, true].map((v) => (
              <button key={String(v)} type="button" onClick={() => setYearly(v)} aria-pressed={yearly === v}>
                {v ? t.yearly : t.monthly}
              </button>
            ))}
          </div>
          <span className={`text-[0.92rem] transition-colors ${yearly ? "text-accent" : "text-muted"}`}>{t.yearlyHint}</span>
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
                className={`panel relative flex flex-col p-7 ${hot ? "!border-accent-fill" : ""}`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="card-title">{c.name}</h3>
                  {hot && <span className="text-[0.88rem] font-medium text-accent">{t.recommended}</span>}
                </div>
                <p className="mt-2 text-[0.95rem] leading-[1.5] text-muted">{c.desc}</p>
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-[2.6rem] font-semibold leading-none tracking-[-0.04em]">{eur(amount(p.price))}</span>
                  <span className="text-[0.95rem] text-muted">{per}</span>
                </div>
                <p className="mt-2 text-[0.88rem] text-muted-2">{fmt(yearly ? t.yearlyNote : t.vat, { full: eur(p.price * 12), gross: gross(amount(p.price)) })}</p>
                <a href="#warteliste" className={`btn mt-6 w-full ${hot ? "btn-primary" : "btn-ghost"}`}>
                  {t.cta}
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

          <article className="panel flex flex-col p-7">
            <h3 className="card-title">{t.plans.custom.name}</h3>
            <p className="mt-2 text-[0.95rem] leading-[1.5] text-muted">{t.plans.custom.desc}</p>
            <div className="mt-6 flex items-baseline">
              <span className="text-[2rem] font-semibold leading-[1.3] tracking-[-0.035em]">{t.plans.custom.price}</span>
            </div>
            <p className="mt-2 text-[0.88rem] text-muted-2">{t.plans.custom.note}</p>
            <a href="#kontakt" className="btn btn-ghost mt-6 w-full">
              {t.plans.custom.cta}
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

        <p className="mt-6 max-w-[640px] text-[0.95rem] leading-[1.6] text-muted">{t.waitNote}</p>

        <div className="mt-12 grid gap-[18px] lg:grid-cols-[1.25fr_1fr]">
          {/* Rechner: Personen → günstigstes passendes Abo */}
          <div className="panel p-7">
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
              className="mt-4 w-full accent-accent-fill"
            />
            <div className="mt-1 flex justify-between text-[0.85rem] text-muted-2">
              <span>1</span>
              <span>{t.calc.over}</span>
            </div>

            <div className="mt-6 border-t border-line pt-5" aria-live="polite">
              {best ? (
                <>
                  <span className="eyebrow">{fmt(t.calc.plan, { plan: t.plans[best.id].name })}</span>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-[2rem] font-semibold leading-none tracking-[-0.035em]">{eur(amount(best.month))}</span>
                    <span className="text-[0.92rem] text-muted">{per}</span>
                  </div>
                  <p className="mt-2 text-[0.88rem] text-muted">{fmt(t.calc.credit, { credit: credits(best.credit) })}</p>
                </>
              ) : (
                <>
                  <span className="eyebrow">{fmt(t.calc.plan, { plan: t.plans.custom.name })}</span>
                  <p className="mt-2 text-[0.95rem]">{t.calc.custom}</p>
                  <a href="#kontakt" className="btn btn-primary btn-sm mt-4">{t.plans.custom.cta}</a>
                </>
              )}
            </div>
            {best && <p className="mt-3 text-[0.88rem] text-muted-2">{fmt(t.vat, { gross: gross(amount(best.month)) })}</p>}
          </div>

          <div className="grid content-center gap-8 lg:pl-8">
            {t.info.map(([h, p]) => (
              <div key={h}>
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
