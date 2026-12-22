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
import Pricing from "@/components/site/Pricing";
import { ReviewsSection } from "@/components/site/ReviewsSection";
import { DataSafety, FAQ } from "@/components/site/Sections";
import Waitlist from "@/components/site/Waitlist";
import { Contact, Footer } from "@/components/site/Closing";
import { RevealObserver } from "@/components/site/ui";

// Google-Bewertungen höchstens alle 6 Stunden neu laden (Kostenbremse, lib/reviews.ts)
export const revalidate = 21600;

// Nur hier, nicht im Layout: sonst zeigten Impressum und Datenschutz auf die Startseite
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: { canonical: `/${locale}`, languages: { de: "/de", en: "/en", "x-default": "/de" } } };
}

/**
 * Startseite = Solvomind (Alis Entscheidung 19.12.2026: das Produkt steht vorn, die frühere Agentur-Seite ist weg).
 * Titel und Beschreibung kommen aus dem Layout (t.meta).
 * Zwei Wege, überall gleich: Termin buchen (#kontakt, blau) und Warteliste (#warteliste), solange Solvomind noch nicht
 * buchbar ist. Danach wird aus der Warteliste das Abo.
 */
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDict(locale);
  const l = locale as Locale;
  return (
    <>
      <Navbar t={t.nav} locale={l} />
      <main id="main">
        <Hero t={t.hero} depts={t.depts} />
        <LogoBand label={t.band.label} all={t.band.all} />
        <Compare t={t.compare} depts={t.depts} how={t.how} />
        <HowItWorks t={t.how} names={DEPARTMENTS.map((d) => t.depts[d.id].name)} />
        <Features t={t.features} depts={t.depts} locale={locale} jobs={DEPARTMENTS.map((d) => t.team.depts[d.id].jobs[0].title)} />
        <Team t={t.team} depts={t.depts} />
        <Integrations t={t.integrations} />
        <Pricing t={t.pricing} locale={l} />
        <ReviewsSection r={t.reviews} locale={l} />
        <DataSafety t={t.data} />
        <FAQ t={t.faq} />
        <Contact t={t.contact} c={t.consent} locale={l} />
        <Waitlist t={t.waitlist} locale={l} />
      </main>
      <Footer t={t.footer} locale={l} />
      <RevealObserver />
    </>
  );
}
