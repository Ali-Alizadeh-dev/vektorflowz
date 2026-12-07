import { getDict, type Locale } from "@/lib/i18n";
import Navbar from "@/components/site/Navbar";
import { AgencyHero, Services, ProductTeaser, Method, ReviewsSection } from "@/components/site/Agency";
import { Founder, FAQ } from "@/components/site/Sections";
import { Contact, Footer } from "@/components/site/Closing";
import { RevealObserver } from "@/components/site/ui";

// Google-Bewertungen höchstens alle 6 Stunden neu laden (Kostenbremse, lib/reviews.ts)
export const revalidate = 21600;

/**
 * Startseite = Solvomind, die KI-Agentur (Alis Entscheidung 07.12.2026: die Agentur steht im Vordergrund).
 * Das Produkt Solvo OS hat seine eigene Seite unter /[locale]/solvo-os. Titel und Beschreibung kommen aus dem Layout (t.meta).
 */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const a = t.agency;
  const l = locale as Locale;
  return (
    <>
      <Navbar t={t.nav} locale={l} />
      <main id="main">
        <AgencyHero t={a.hero} r={t.reviews} locale={l} />
        <Services t={a.services} />
        <ProductTeaser t={a.product} locale={l} />
        <Method t={a.method} />
        <ReviewsSection t={t.reviews} locale={l} />
        <Founder t={t.founder} />
        <FAQ t={a.faq} />
        <Contact t={a.contact} c={t.consent} locale={l} />
      </main>
      <Footer t={t.footer} locale={l} />
      <RevealObserver />
    </>
  );
}
