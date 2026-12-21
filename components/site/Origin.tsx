import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import Reviews, { RatingBadge } from "./Reviews";

/** „Wer dahinter steht“: Gründer mit großem Foto und Gespräch vereinbaren. */
export default function Origin({ t }: { t: Dict["origin"] }) {
  return (
    <section id="ueber-uns" className="sec sec-paper">
      <div className="wrap">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,440px)] lg:gap-16">
          <div>
            <span className="eyebrow rv">{t.eyebrow}</span>
            <h2 className="rv mt-[18px] text-[clamp(2rem,1.2rem+2.2vw,3rem)] font-bold leading-[1.05] tracking-[-0.04em]" style={{ ["--d" as string]: ".05s" }}>{t.title}</h2>
            <div className="mt-6 max-w-[560px] space-y-4 text-[17px] leading-[1.6] text-fg/80">
              {t.text.map((p, k) => <p key={k} className="rv" style={{ ["--d" as string]: `${0.1 + k * 0.05}s` }}>{p}</p>)}
            </div>
            <a href="#kontakt" className="btn btn-ghost rv mt-8 inline-flex" style={{ ["--d" as string]: ".2s" }}>{t.cta} <ArrowRight size={15} /></a>
          </div>
          <figure className="rv mx-auto w-full max-w-[440px]" style={{ ["--d" as string]: ".08s" }}>
            <span className="relative block aspect-square overflow-hidden rounded-[28px] border border-line-2 bg-surface-2">
              <Image src="/ali-alizadeh.jpg" alt={t.name} fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover" />
            </span>
            <figcaption className="mt-4">
              <b className="block text-[1.1rem] font-semibold tracking-[-0.01em]">{t.name}</b>
              <span className="mt-0.5 block text-[0.88rem] text-muted">{t.role}</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Google-Bewertungen als eigener Abschnitt (aus früheren Projekten, nicht zum Produkt). */
export function ReviewsSection({ r, locale }: { r: Dict["reviews"]; locale: Locale }) {
  return (
    <section id="bewertungen" className="sec">
      <div className="wrap">
        <div className="rv mb-6 flex flex-wrap items-center justify-between gap-3">
          <b className="text-[1.25rem] font-semibold tracking-[-0.02em]">{r.title}</b>
          <RatingBadge t={r} locale={locale} />
        </div>
        <Reviews t={r} locale={locale} limit={3} />
      </div>
    </section>
  );
}
