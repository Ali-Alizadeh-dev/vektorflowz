"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Instagram } from "lucide-react";
import type { Dict, Locale } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { openConsent, saveConsent, useConsent } from "@/lib/consent";
import { LogoLockup } from "@/components/Logo";
import { GUIDES_PATH } from "@/lib/guides";
import ali from "@/public/ali-alizadeh.jpg";

/**
 * Cal.com-Kalender, eingebettet über das offizielle Embed-Script.
 * - Lädt erst, wenn der Kontaktbereich in die Nähe kommt (keine Verzögerung
 *   der Hero-Animation, keine Verbindung zu Cal.com ohne Hinscrollen).
 * - Dunkles Theme mit den Farben der Seite, damit der Kalender „dunkel auf
 *   dunkel" ohne sichtbaren Rahmen in der Karte sitzt.
 */
const CAL_VARS = {
  "cal-brand": "#2b66f6",
  "cal-brand-emphasis": "#3d74f8",
  "cal-brand-text": "#ffffff",
  "cal-bg": "#121316",
  "cal-bg-emphasis": "#1f2125",
  "cal-bg-subtle": "#17191c",
  "cal-bg-muted": "#17191c",
  "cal-bg-inverted": "#efefed",
  "cal-border": "rgba(239,239,237,0.13)",
  "cal-border-emphasis": "rgba(239,239,237,0.22)",
  "cal-border-subtle": "rgba(239,239,237,0.075)",
  "cal-border-booker": "rgba(239,239,237,0.09)",
  "cal-text": "#efefed",
  "cal-text-emphasis": "#ffffff",
  "cal-text-subtle": "#9b9ea5",
  "cal-text-muted": "#6b6f77",
  "cal-text-inverted": "#0b0c0e",
};

type CalApi = ((...a: unknown[]) => void) & { ns: Record<string, (...a: unknown[]) => void>; q?: unknown[]; loaded?: boolean };

function loadCal(): CalApi {
  const w = window as unknown as { Cal?: CalApi };
  if (!w.Cal) {
    // Offizieller Lade-Stub von Cal.com (Befehle werden gepuffert, bis embed.js da ist)
    const push = (a: { q: unknown[] }, ar: unknown) => a.q.push(ar);
    const Cal = function (this: unknown, ...ar: unknown[]) {
      const cal = Cal as unknown as CalApi & { q: unknown[] };
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const sc = document.createElement("script");
        sc.src = "https://app.cal.com/embed/embed.js";
        sc.async = true;
        document.head.appendChild(sc);
        cal.loaded = true;
      }
      if (ar[0] === "init") {
        const api = function (...a: unknown[]) { push(api as unknown as { q: unknown[] }, a); } as unknown as { q: unknown[] };
        api.q = [];
        const ns = ar[1];
        if (typeof ns === "string") {
          cal.ns[ns] = cal.ns[ns] || (api as unknown as (...a: unknown[]) => void);
          push(cal.ns[ns] as unknown as { q: unknown[] }, ar);
          push(cal, ["initNamespace", ns]);
        } else push(cal, ar);
        return;
      }
      push(cal, ar);
    } as unknown as CalApi;
    w.Cal = Cal;
  }
  return w.Cal;
}

export function Contact({ t, c, locale }: { t: Dict["contact"]; c: Dict["consent"]; locale: Locale }) {
  const consent = useConsent();
  const allowed = consent === "all";
  const ref = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setLoad(true), io.disconnect()), { rootMargin: "900px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!load || !allowed || !box.current) return;
    const ns = "solvomind";
    const Cal = loadCal();
    Cal("init", ns, { origin: "https://app.cal.com" });
    const api = Cal.ns[ns];
    api("inline", {
      elementOrSelector: box.current,
      calLink: SITE.cal,
      config: { layout: "month_view", theme: "dark", locale },
    });
    api("ui", {
      theme: "dark",
      layout: "month_view",
      hideEventTypeDetails: true,
      cssVarsPerTheme: { dark: CAL_VARS, light: CAL_VARS },
      styles: { branding: { brandColor: "#2b66f6" } },
    });
    api("on", { action: "linkReady", callback: () => setReady(true) });
    const fallback = setTimeout(() => setReady(true), 6000);
    return () => clearTimeout(fallback);
  }, [load, allowed, locale]);

  const gate = consent !== undefined && !allowed;
  return (
    <section id="kontakt" className="sec sec-paper">
      <div id="ueber-uns" className="wrap">
        {/* Text links, Kalender rechts (Ali, 31.12.2026); unter 768 px Breite rutschen bei Cal.com die Uhrzeiten unter den Kalender, deshalb 800 px: Reserve für einen Scrollbalken, sonst springt er hin und her. Sichtbar sind davon 720 px, Cal.com lässt je 40 px Rand: den gleicht -mx-10 aus */}
        <div className={`grid gap-y-10 ${gate ? "items-center gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]" : "items-start gap-x-28 xl:grid-cols-[minmax(0,1fr)_720px]"}`}>
          <div>
            <h2 className="h2">{t.title}</h2>
            <p className="lead mt-5">{t.sub}</p>
            <div className="mt-8 flex items-center gap-4">
              <Image src={ali} alt={t.name} sizes="88px" className="h-[88px] w-[88px] flex-none rounded-[18px] object-cover" />
              <p className="text-[15px] leading-[1.5]">
                <b className="block font-semibold">{t.name}</b>
                <span className="text-muted">{t.role}</span>
              </p>
            </div>
          </div>
          <div ref={ref} className="relative min-w-0">
            {gate && (
              <div className="panel p-7">
                <h3 className="text-[19px] font-semibold tracking-[-0.02em]">{t.pick}</h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.6] text-muted">{c.calText}</p>
                <button type="button" onClick={() => saveConsent("all")} className="btn btn-primary btn-lg mt-6 w-full">{c.calLoad}</button>
                <p className="mt-5 border-t border-line pt-5 text-[14.5px] leading-[1.6] text-muted">
                  {t.alt} <a href={`mailto:${SITE.email}`} className="link break-words">{SITE.email}</a>
                </p>
              </div>
            )}
            {!gate && (
              <>
                <div ref={box} className={`cal-box min-h-[520px] w-full xl:-mx-10 xl:w-[800px] transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`} />
                {!ready && (
                  <div className="pointer-events-none absolute inset-0 grid place-items-center text-[0.9rem] text-muted-2">
                    <span className="tdots"><i /><i /><i /></span>
                  </div>
                )}
                <p className="mt-4 text-[14.5px] text-muted">
                  {t.alt} <a href={`mailto:${SITE.email}`} className="link">{SITE.email}</a>
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const APP = "https://app.solvomind.de"; // Kündigen und widerrufen ohne Anmeldung (§§ 312k, 356a BGB)

export function Footer({ t, locale }: { t: Dict["footer"]; locale: Locale }) {
  const L = t.links;
  const cols = [
    { h: t.product, items: [[L.platform, "#plattform"], [L.how, "#ablauf"], [L.agents, "#agenten"], [L.integrations, "#integrationen"], [L.prices, "#preise"], [L.faq, "#faq"]] },
    { h: t.company, items: [[L.guide, GUIDES_PATH], [L.waitlist, "#warteliste"], [L.contact, "#kontakt"]] },
    { h: t.legal, items: [[L.imprint, `/${locale}/impressum`], [L.privacy, `/${locale}/datenschutz`], [L.terms, `/${locale}/agb`], [L.dpa, `/${locale}/avv`], [L.cancel, `${APP}/kuendigen`], [L.withdraw, `${APP}/widerrufen`]] },
  ];
  const home = (h: string) => (h.startsWith("#") ? `/${locale}${h}` : h);
  return (
    <footer className="border-t border-line ">
      <div className="wrap py-14 md:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href={`/${locale}`} className="inline-flex"><LogoLockup /></a>
            <p className="mt-4 max-w-xs text-[0.92rem] leading-relaxed text-muted">{t.claim}</p>
            <span className="eyebrow mt-6">{t.follow}</span>
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="mt-3 grid h-10 w-10 place-items-center rounded-xl border border-line text-muted transition-colors hover:border-line-2 hover:text-fg">
              <Instagram size={17} />
            </a>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <span className="eyebrow">{c.h}</span>
              <ul className="mt-4 space-y-2.5">
                {c.items.map(([label, href]) => (
                  <li key={href}><a href={home(href)} className="text-[0.92rem] text-fg/75 transition-colors hover:text-fg">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-line pt-6 text-[0.88rem] text-muted-2 md:flex-row">
          <span>© {new Date().getFullYear()} Solvomind · Ali Alizadeh. {t.rights}</span>
          <span className="flex items-center gap-5">
            <button type="button" onClick={openConsent} className="transition-colors hover:text-fg">{t.cookies}</button>
            <span>{t.made}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
