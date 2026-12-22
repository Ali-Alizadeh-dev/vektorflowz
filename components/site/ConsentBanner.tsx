"use client";

import type { Dict, Locale } from "@/lib/i18n";
import { saveConsent, useConsentOpen } from "@/lib/consent";

/** Schmale Leiste statt Kasten: Beim ersten Besuch bleiben die Knöpfe im Startbereich frei. */
export default function ConsentBanner({ t, locale }: { t: Dict["consent"]; locale: Locale }) {
  const [open, setOpen] = useConsentOpen();
  if (!open) return null;

  const choose = (c: "necessary" | "all") => {
    setOpen(false);
    saveConsent(c);
  };

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      className="fixed inset-x-3 bottom-3 z-[60] mx-auto flex max-w-[1040px] flex-col gap-2.5 rounded-[16px] border border-line-2 bg-surface-2 p-3.5 motion-safe:animate-[tIn_.3s_var(--ease)_both] md:flex-row md:items-center md:gap-8 md:px-5 md:py-4"
    >
      <b id="consent-title" className="sr-only">{t.title}</b>
      <p className="text-[0.8125rem] leading-snug md:leading-normal text-muted">
        {t.text}{" "}
        <a href={`/${locale}/datenschutz`} className="whitespace-nowrap text-fg/80 underline decoration-line-2 underline-offset-4 hover:text-fg">
          {t.privacy}
        </a>
      </p>
      <div className="grid shrink-0 grid-cols-2 gap-2.5">
        <button type="button" onClick={() => choose("necessary")} className="btn btn-ghost btn-sm w-full justify-center whitespace-nowrap">
          {t.necessary}
        </button>
        <button type="button" onClick={() => choose("all")} className="btn btn-ghost btn-sm w-full justify-center whitespace-nowrap">
          {t.all}
        </button>
      </div>
    </div>
  );
}
