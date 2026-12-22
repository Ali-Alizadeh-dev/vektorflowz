import type { Dict, Locale } from "@/lib/i18n";
import Reviews, { RatingBadge } from "./Reviews";

/** Google-Bewertungen als eigener Abschnitt (aus früheren Projekten, nicht zum Produkt). */
export function ReviewsSection({ r, locale }: { r: Dict["reviews"]; locale: Locale }) {
  return (
    <section id="bewertungen" className="sec flush">
      <div className="wrap">
        <div className="rv mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="h2 !text-[clamp(1.5rem,1.2rem+1vw,2rem)]">{r.title}</h2>
          <RatingBadge t={r} locale={locale} />
        </div>
        <Reviews t={r} locale={locale} limit={3} />
      </div>
    </section>
  );
}
