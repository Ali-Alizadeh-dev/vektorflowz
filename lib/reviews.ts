import { SITE } from "@/lib/site";

/**
 * Google-Bewertungen von Solvomind, automatisch über die Places API (New).
 *
 * Quelle: developers.google.com/maps/documentation/places/web-service/place-details (07.12.2026)
 * - Feldmaske mit `reviews` = SKU „Place Details Enterprise + Atmosphere“: 1.000 Aufrufe im Monat frei,
 *   danach 25 $ pro 1.000 (developers.google.com/maps/billing-and-pricing/pricing). Höchstens 5 Bewertungen pro Abruf.
 * - Pflicht beim Anzeigen (…/places/web-service/policies): Autor nennen, Link zur Bewertung auf Google Maps,
 *   Hinweis auf die Sortierung und dass Google Bewertungen nicht prüft.
 *
 * Kostenbremse: höchstens ein Abruf alle 6 Stunden (≈ 120 im Monat, alle Seiten und Sprachen teilen ihn).
 * Ohne GOOGLE_PLACES_API_KEY und GOOGLE_PLACE_ID zeigt die Seite die beiden Bewertungen,
 * die am 07.12.2026 auf Google Maps standen (Stand ohne Datum).
 */

export type Review = { author: string; authorUrl?: string; rating: number; text: string; time?: string; url: string };
export type Reviews = { rating: number; count: number; url: string; reviews: Review[] };

const FALLBACK: Reviews = {
  rating: 5,
  count: 2,
  url: SITE.googleMaps,
  reviews: [
    {
      author: "Leon Schmidt",
      rating: 5,
      url: SITE.googleMaps,
      text: "Super Erfahrung mit Solvomind! Ali hat unsere Abläufe genau analysiert und passende KI-Automatisierungen für E-Mails, Kundenanfragen, Terminplanung und Akquise eingerichtet. Dadurch sparen wir jede Woche viel Zeit und konnten bereits neue Kunden gewinnen. Die Zusammenarbeit war professionell, unkompliziert und zuverlässig. Absolut empfehlenswert!",
    },
    {
      author: "Abdyl B",
      rating: 5,
      url: SITE.googleMaps,
      text: "Sehr gute Erfahrung mit solvomind! Ali hat sich die Zeit genommen, unsere Abläufe genau zu verstehen, und darauf KI-Automatisierungen für E-Mail-Bearbeitung, Kundenanfragen, Terminvergabe und Kaltakquise gebaut. Anfragen werden jetzt automatisch sortiert, die Antworten sind vorbereitet und gehen mit einem Klick raus. Termine landen direkt im Kalender, ohne Hin-und-her-Mails. Auch die Kaltakquise läuft inzwischen automatisiert, und wir haben darüber bereits mehrere Neukunden gewonnen. Die Betreuung war persönlich, schnell und verständlich, ganz ohne Fachchinesisch. Wir sparen jede Woche spürbar Zeit. Klare Empfehlung!",
    },
  ],
};

type PlaceReview = {
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  publishTime?: string;
  googleMapsUri?: string;
  authorAttribution?: { displayName?: string; uri?: string };
};

export async function getReviews(): Promise<Reviews> {
  const key = process.env.GOOGLE_PLACES_API_KEY;
  const id = process.env.GOOGLE_PLACE_ID;
  if (!key || !id) return FALLBACK;
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(id)}?languageCode=de`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews" },
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(`Places API ${r.status}`);
    const p = (await r.json()) as { rating?: number; userRatingCount?: number; googleMapsUri?: string; reviews?: PlaceReview[] };
    const reviews = (p.reviews ?? [])
      .map((v): Review => ({
        author: v.authorAttribution?.displayName ?? "Google",
        authorUrl: v.authorAttribution?.uri,
        rating: v.rating ?? 5,
        // Original statt Google-Übersetzung: so steht es da, wie die Person es geschrieben hat
        text: v.originalText?.text ?? v.text?.text ?? "",
        time: v.publishTime,
        url: v.googleMapsUri ?? p.googleMapsUri ?? SITE.googleMaps,
      }))
      .filter((v) => v.text);
    if (!reviews.length) return FALLBACK;
    return { rating: p.rating ?? FALLBACK.rating, count: p.userRatingCount ?? reviews.length, url: p.googleMapsUri ?? SITE.googleMaps, reviews };
  } catch (e) {
    console.error("[reviews]", e);
    return FALLBACK;
  }
}
