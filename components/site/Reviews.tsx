import { siGoogle } from "simple-icons";
import { ArrowUpRight, Star } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import { fmt } from "@/lib/i18n";
import { getReviews, type Review } from "@/lib/reviews";

/**
 * Google-Bewertungen (Server-Komponente). Keine Bilder von Google im Browser des Besuchers:
 * statt Profilfoto ein Kreis mit Initialen, damit ohne Einwilligung keine Daten an Google gehen.
 */

function GoogleG({ size = 14 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden className="flex-none">
      <path d={siGoogle.path} fill="currentColor" />
    </svg>
  );
}

export function Stars({ n, size = 14 }: { n: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${n} / 5`}>
      {[0, 1, 2, 3, 4].map((k) => (
        <Star key={k} size={size} strokeWidth={0} fill={k < Math.round(n) ? "#F5A524" : "rgba(239,239,237,.18)"} />
      ))}
    </span>
  );
}

function ago(iso: string | undefined, locale: Locale) {
  if (!iso) return "";
  const days = Math.round((Date.now() - Date.parse(iso)) / 86_400_000);
  if (!Number.isFinite(days)) return "";
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: "auto" });
  if (days < 7) return rtf.format(-days, "day");
  if (days < 60) return rtf.format(-Math.round(days / 7), "week");
  if (days < 365) return rtf.format(-Math.round(days / 30), "month");
  return rtf.format(-Math.round(days / 365), "year");
}

function initials(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join("");
}

function Card({ r, t, locale, d }: { r: Review; t: Dict["reviews"]; locale: Locale; d: number }) {
  const when = ago(r.time, locale);
  return (
    <figure className="panel rv flex flex-col p-6 md:p-7" style={{ ["--d" as string]: `${d}s` }}>
      <div className="flex items-center justify-between gap-3">
        <Stars n={r.rating} />
        <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-muted-2"><GoogleG size={12} /> Google</span>
      </div>
      <blockquote className="mt-4 flex-1 text-[1rem] leading-[1.6] text-fg/85">{t.open}{r.text}{t.close}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-4">
        <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-surface-3 text-[0.72rem] font-semibold text-fg/80" aria-hidden>
          {initials(r.author)}
        </span>
        <span className="min-w-0 flex-1">
          {r.authorUrl ? (
            <a href={r.authorUrl} target="_blank" rel="noopener noreferrer nofollow" className="block truncate text-[0.9rem] font-semibold hover:underline">{r.author}</a>
          ) : (
            <b className="block truncate text-[0.9rem] font-semibold">{r.author}</b>
          )}
          <span className="block text-[0.75rem] text-muted-2">{when ? `${t.source} · ${when}` : t.source}</span>
        </span>
        <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex flex-none items-center gap-1 text-[0.75rem] text-muted transition-colors hover:text-fg">
          {t.view} <ArrowUpRight size={13} />
        </a>
      </figcaption>
    </figure>
  );
}

/** Kopfzeile mit Gesamtnote, z. B. „5,0 · 2 Bewertungen bei Google“. */
export async function RatingBadge({ t, locale }: { t: Dict["reviews"]; locale: Locale }) {
  const data = await getReviews();
  const nf = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  return (
    <a
      href={data.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-9 items-center gap-2.5 rounded-full border border-line bg-surface-2 px-3.5 text-[0.82rem] text-fg/85 transition-colors hover:border-line-2"
    >
      <GoogleG size={14} />
      <b className="font-semibold tabular-nums">{nf.format(data.rating)}</b>
      <Stars n={data.rating} size={13} />
      <span className="text-muted">{fmt(t.count, { n: data.count })}</span>
    </a>
  );
}

export default async function Reviews({ t, locale, limit = 3 }: { t: Dict["reviews"]; locale: Locale; limit?: number }) {
  const data = await getReviews();
  const list = data.reviews.slice(0, limit);
  return (
    <div>
      <div className={`grid gap-5 ${list.length > 2 ? "lg:grid-cols-3" : ""} md:grid-cols-2`}>
        {list.map((r, k) => <Card key={`${r.author}-${k}`} r={r} t={t} locale={locale} d={k * 0.06} />)}
      </div>
      <p className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[0.75rem] text-muted-2">
        <span>{t.notice}</span>
        <a href={data.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-muted transition-colors hover:text-fg">
          {t.all} <ArrowUpRight size={13} />
        </a>
      </p>
    </div>
  );
}
