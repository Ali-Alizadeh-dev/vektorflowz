import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans } from "next/font/google";
import "../globals.css";
import { LOCALES, getDict, isLocale } from "@/lib/i18n";
import { COMPANY, SITE } from "@/lib/site";
import ConsentBanner from "@/components/site/ConsentBanner";

// Selbst gehostet über next/font – keine Anfrage an Google-Server (DSGVO).
// Eine Schrift für alles (Headlines + Text), eng gesetzt.
// Variable Font (200–800) – erlaubt auch Zwischenstärken wie 450.
const sans = Plus_Jakarta_Sans({ variable: "--font-sans", display: "swap", subsets: ["latin"] });

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = getDict(locale);
  return {
    metadataBase: new URL(SITE.url),
    title: t.meta.title,
    description: t.meta.description,
    authors: [{ name: "Ali Alizadeh" }],
    icons: {
      icon: [
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
    openGraph: { title: t.meta.title, description: t.meta.description, locale: t.meta.ogLocale, type: "website", siteName: COMPANY, images: [{ url: `/og-${locale}.png`, width: 1200, height: 630, alt: t.meta.title }] },
    twitter: { card: "summary_large_image" },
  };
}

export const viewport: Viewport = { themeColor: "#0b0c0e" };

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <html lang={locale} className={sans.variable}>
      <body>
        {children}
        <ConsentBanner t={getDict(locale).consent} locale={locale} />
      </body>
    </html>
  );
}
