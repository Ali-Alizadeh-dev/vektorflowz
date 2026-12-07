import type { Metadata } from "next";
import { getDict, type Locale } from "@/lib/i18n";
import { DEPARTMENTS } from "@/lib/departments";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import LogoBand from "@/components/site/LogoBand";
import Compare from "@/components/site/Compare";
import HowItWorks from "@/components/site/HowItWorks";
import Features from "@/components/site/Features";
import Team from "@/components/site/Team";
import Integrations from "@/components/site/Integrations";
import { Origin } from "@/components/site/Agency";
import { DataSafety, FAQ } from "@/components/site/Sections";
import { Contact, Footer } from "@/components/site/Closing";
import Waitlist from "@/components/site/Waitlist";
import { RevealObserver } from "@/components/site/ui";

// Google-Bewertungen höchstens alle 6 Stunden neu laden (Kostenbremse, lib/reviews.ts)
export const revalidate = 21600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const m = getDict(locale).productMeta;
  return {
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `/${locale}/solvo-os`,
      languages: { de: "/de/solvo-os", en: "/en/solvo-os", "x-default": "/de/solvo-os" },
    },
    openGraph: { title: m.title, description: m.description, type: "website" },
  };
}

/**
 * Produktseite Solvo OS. Kein Umschalter in der Navigation, das Logo führt zurück zur Startseite (Solvomind).
 * Hauptknopf überall: Warteliste (#warteliste), solange Solvo OS noch nicht frei verfügbar ist.
 */
export default async function SolvoOsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const l = locale as Locale;
  return (
    <>
      <Navbar t={{ ...t.nav, ...t.productNav, switch: undefined }} locale={l} path="/solvo-os" ctaHref="#warteliste" />
      <main id="main">
        <Hero t={t.hero} depts={t.depts} />
        <LogoBand label={t.band.label} />
        <Compare t={t.compare} depts={t.depts} how={t.how} />
        <HowItWorks t={t.how} names={DEPARTMENTS.map((d) => t.depts[d.id].name)} />
        <Features t={t.features} depts={t.depts} locale={locale} jobs={DEPARTMENTS.map((d) => t.team.depts[d.id].jobs[0].title)} />
        <Team t={t.team} depts={t.depts} />
        <Integrations t={t.integrations} />
        <Origin t={t.origin} r={t.reviews} locale={l} />
        <DataSafety t={t.data} />
        <FAQ t={t.faq} />
        <Waitlist t={t.waitlist} locale={l} />
        <Contact t={t.contact} c={t.consent} locale={l} />
      </main>
      <Footer t={t.footer} locale={l} />
      <RevealObserver />
    </>
  );
}
