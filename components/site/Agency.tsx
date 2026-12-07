import { ArrowRight, Search, Workflow, Server, LifeBuoy } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import Reviews, { RatingBadge } from "./Reviews";
import { SectionHead, AgentOrb } from "./ui";

/**
 * Bausteine der Startseite (Solvomind, die KI-Agentur) und der Abschnitt
 * „Wer dahinter steht“ auf der Produktseite /solvo-os. Gleiche Klassen wie der Rest der Seite.
 */

type E = Dict["agency"];

export async function AgencyHero({ t, r, locale }: { t: E["hero"]; r: Dict["reviews"]; locale: Locale }) {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(80%_70%_at_50%_30%,#121418_0%,#0b0c0e_70%)] pb-[104px] pt-[clamp(132px,20vh,200px)]">
      <div className="wrap text-center">
        <span className="eyebrow hero-in">{t.eyebrow}</span>
        <h1 className="hero-in mx-auto mt-5 max-w-[900px] text-[clamp(2.1rem,3.2vw,3.6rem)] font-bold leading-[1.08] tracking-[-0.045em] [text-wrap:balance]" style={{ animationDelay: ".06s" }}>
          {t.titleA} <br className="hidden sm:block" /><span className="text-accent">{t.titleB}</span>
        </h1>
        <p className="hero-in mx-auto mt-5 max-w-[680px] text-[17px] font-[450] leading-[1.55] text-muted [text-wrap:balance] md:text-[19px]" style={{ animationDelay: ".12s" }}>
          {t.sub}
        </p>
        <div className="hero-in mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: ".2s" }}>
          <a href="#kontakt" className="btn btn-light">{t.cta}</a>
          <a href="#leistungen" className="btn btn-ghost">{t.cta2}</a>
        </div>
        <div className="hero-in mt-8 flex justify-center" style={{ animationDelay: ".28s" }}>
          <RatingBadge t={r} locale={locale} />
        </div>
      </div>
    </section>
  );
}

export function Services({ t }: { t: E["services"] }) {
  const icons = [Search, Workflow, Server, LifeBuoy];
  return (
    <section id="leistungen" className="sec">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
        <div className="head-gap grid gap-5 md:grid-cols-2">
          {t.items.map(([h, p, tags], k) => {
            const I = icons[k];
            return (
              <article key={h} className="panel rv flex flex-col p-6 md:p-[30px]" style={{ ["--d" as string]: `${(k % 2) * 0.08}s` }}>
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-line-2 text-accent"><I size={19} /></span>
                <h3 className="card-title mt-6">{h}</h3>
                <p className="card-text mt-2.5 flex-1">{p}</p>
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {tags.split(" · ").map((x) => <span key={x} className="chip h-7 text-[0.74rem]">{x}</span>)}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Startseite: das eigene Produkt Solvo OS mit den acht Agenten-Figuren und dem Weg zur Produktseite. */
export function ProductTeaser({ t, locale }: { t: E["product"]; locale: Locale }) {
  return (
    <section id="solvo-os" className="sec pt-0">
      <div className="wrap">
        <div className="panel rv grid items-center gap-10 p-7 md:grid-cols-[1.15fr_1fr] md:p-12">
          <div>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="mt-[18px] text-[clamp(1.8rem,1.1rem+1.8vw,2.6rem)] font-bold leading-[1.08] tracking-[-0.04em]">{t.title}</h2>
            <p className="mt-5 max-w-[520px] text-[17px] leading-[1.6] text-fg/80">{t.text}</p>
            <a href={`/${locale}/solvo-os`} className="btn btn-light mt-8 inline-flex">
              {t.cta} <ArrowRight size={15} />
            </a>
          </div>
          <div className="grid grid-cols-4 justify-items-center gap-x-3 gap-y-5" aria-hidden>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <AgentOrb key={i} i={i} size={68} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Method({ t }: { t: E["method"] }) {
  const h3 = "rv mt-[18px] text-[clamp(2rem,1.2rem+2.2vw,3rem)] font-bold leading-[1.05] tracking-[-0.04em]";
  return (
    <section id="ablauf" className="border-y border-line bg-[#0c0d10]">
      <div className="wrap py-[120px] max-md:py-20">
        <span className="eyebrow rv">{t.eyebrow}</span>
        <h2 className={h3} style={{ ["--d" as string]: ".05s" }}>{t.title}</h2>
        <ol className="mt-12 grid gap-10 border-t border-fg/70 pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {t.steps.map(([h, meta, p], k) => (
            <li key={h} className="rv" style={{ ["--d" as string]: `${k * 0.06}s` }}>
              <span className="text-[0.8rem] font-semibold tabular-nums text-accent">{String(k + 1).padStart(2, "0")}</span>
              <b className="mt-3 block text-[1.2rem] font-semibold leading-snug tracking-[-0.015em]">{h}</b>
              {meta && <span className="mt-1 block text-[0.8rem] text-muted-2">{meta}</span>}
              <p className="mt-3 text-[0.98rem] leading-[1.6] text-muted">{p}</p>
            </li>
          ))}
        </ol>
        <a href="#kontakt" className="btn btn-ghost rv mt-12 inline-flex">
          {t.cta} <ArrowRight size={15} />
        </a>
      </div>
    </section>
  );
}

export function ReviewsSection({ t, locale }: { t: Dict["reviews"]; locale: Locale }) {
  return (
    <section id="kundenstimmen" className="sec sec-paper">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        <div className="head-gap">
          <Reviews t={t} locale={locale} />
        </div>
      </div>
    </section>
  );
}

/** Produktseite: wer hinter Solvo OS steht, mit Google-Bewertungen und Weg zur Startseite (Solvomind). */
export function Origin({ t, r, locale }: { t: Dict["origin"]; r: Dict["reviews"]; locale: Locale }) {
  return (
    <section id="solvomind" className="sec sec-paper">
      <div className="wrap">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14">
          <div className="lg:sticky lg:top-28">
            <span className="eyebrow rv">{t.eyebrow}</span>
            <h2 className="rv mt-[18px] text-[clamp(2rem,1.2rem+2.2vw,3rem)] font-bold leading-[1.05] tracking-[-0.04em]" style={{ ["--d" as string]: ".05s" }}>{t.title}</h2>
            <div className="mt-6 space-y-4 text-[17px] leading-[1.6] text-fg/80">
              {t.text.map((p, k) => <p key={k} className="rv" style={{ ["--d" as string]: `${0.08 + k * 0.05}s` }}>{p}</p>)}
            </div>
            <div className="rv mt-8 flex flex-wrap items-center gap-3" style={{ ["--d" as string]: ".2s" }}>
              <a href={`/${locale}`} className="btn btn-ghost">{t.cta} <ArrowRight size={15} /></a>
              <RatingBadge t={r} locale={locale} />
            </div>
          </div>
          <Reviews t={r} locale={locale} limit={2} />
        </div>
      </div>
    </section>
  );
}
