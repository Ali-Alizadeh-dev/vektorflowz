import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import Reviews, { RatingBadge } from "./Reviews";

/** „Wer dahinter steht“: Gründer mit Foto und die Google-Bewertungen von Solvomind (aus Projekten, nicht zum Produkt). */
export default function Origin({ t, r, locale }: { t: Dict["origin"]; r: Dict["reviews"]; locale: Locale }) {
  return (
    <section id="ueber-uns" className="sec sec-paper">
      <div className="wrap">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,420px)_1fr] lg:gap-14">
          <div>
            <span className="eyebrow rv">{t.eyebrow}</span>
            <h2 className="rv mt-[18px] text-[clamp(2rem,1.2rem+2.2vw,3rem)] font-bold leading-[1.05] tracking-[-0.04em]" style={{ ["--d" as string]: ".05s" }}>{t.title}</h2>
            <div className="rv mt-7 flex items-center gap-4" style={{ ["--d" as string]: ".08s" }}>
              <span className="relative h-[84px] w-[84px] flex-none overflow-hidden rounded-[18px] border border-line-2 bg-surface-2">
                <Image src="/ali-alizadeh.jpg" alt={t.name} fill sizes="84px" className="object-cover" />
              </span>
              <span>
                <b className="block text-[1.1rem] font-semibold tracking-[-0.01em]">{t.name}</b>
                <span className="mt-0.5 block text-[0.88rem] text-muted">{t.role}</span>
              </span>
            </div>
            <div className="mt-6 space-y-4 text-[17px] leading-[1.6] text-fg/80">
              {t.text.map((p, k) => <p key={k} className="rv" style={{ ["--d" as string]: `${0.1 + k * 0.05}s` }}>{p}</p>)}
            </div>
            <a href="#kontakt" className="btn btn-ghost rv mt-8 inline-flex" style={{ ["--d" as string]: ".2s" }}>{t.cta} <ArrowRight size={15} /></a>
          </div>
          <div>
            <div className="rv mb-5 flex flex-wrap items-center justify-between gap-3">
              <b className="text-[1.05rem] font-semibold tracking-[-0.01em]">{r.title}</b>
              <RatingBadge t={r} locale={locale} />
            </div>
            <Reviews t={r} locale={locale} limit={2} />
          </div>
        </div>
      </div>
    </section>
  );
}
