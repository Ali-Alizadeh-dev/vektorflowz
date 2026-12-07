import type { Metadata } from "next";
import { getDict, type Locale } from "@/lib/i18n";
import { COMPANY } from "@/lib/site";
import Navbar from "@/components/site/Navbar";
import { EnterpriseHero, Services, Method, ReviewsSection } from "@/components/site/Enterprise";
import { Founder, FAQ } from "@/components/site/Sections";
import { Contact, Footer } from "@/components/site/Closing";
import { RevealObserver } from "@/components/site/ui";

// Google-Bewertungen höchstens alle 6 Stunden neu laden (Kostenbremse, lib/reviews.ts)
export const revalidate = 21600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale).enterprise;
  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: `/${locale}/enterprise`,
      languages: { de: "/de/enterprise", en: "/en/enterprise", "x-default": "/de/enterprise" },
    },
    openGraph: { title: t.meta.title, description: t.meta.description, type: "website" },
  };
}

/** Solvomind als KI-Agentur: Beratung, Umsetzung nach Maß, Solvo OS auf dem eigenen Server. */
export default async function EnterprisePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const e = t.enterprise;
  const l = locale as Locale;
  return (
    <>
      <Navbar t={{ ...t.nav, ...e.nav }} locale={l} brand={COMPANY} home={`/${l}/enterprise`} path="/enterprise" />
      <main id="main">
        <EnterpriseHero t={e.hero} r={t.reviews} locale={l} />
        <Services t={e.services} />
        <Method t={e.method} />
        <ReviewsSection t={t.reviews} locale={l} />
        <Founder t={t.founder} />
        <FAQ t={e.faq} />
        <Contact t={e.contact} c={t.consent} locale={l} />
      </main>
      <Footer t={t.footer} locale={l} />
      <RevealObserver />
    </>
  );
}
