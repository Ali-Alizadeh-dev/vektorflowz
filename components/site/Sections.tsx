import { Check, ShieldCheck, UserRound, Globe, Plus } from "lucide-react";
import type { Dict } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { SectionHead } from "./ui";

export function DataSafety({ t }: { t: Dict["data"] }) {
  const icons = [Globe, ShieldCheck, UserRound, Check];
  return (
    <section className="sec sec-paper">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        <div className="head-gap grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map(([h, p], k) => {
            const I = icons[k];
            return (
              <div key={h} className="panel rv px-6 py-[26px]" style={{ ["--d" as string]: `${k * 0.05}s` }}>
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-line-2 text-accent"><I size={18} /></span>
                <b className="mt-5 block text-[17px] font-bold tracking-[-0.015em]">{h}</b>
                <p className="mt-1.5 text-[14.5px] leading-[1.5] text-muted">{p}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FAQ({ t }: { t: Dict["faq"] }) {
  return (
    <section id="faq" className="sec faq-end">
      <div className="wrap max-w-[820px]">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        <div className="rv head-gap divide-y divide-line border-y border-line">
          {t.items.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.05rem] font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full border border-line-2 transition-transform duration-300 group-open:rotate-45">
                  <Plus size={15} />
                </span>
              </summary>
              <p className="pb-6 pr-12 text-[0.97rem] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
        <p className="rv mt-8 text-center text-[0.92rem] text-muted">
          {t.more}{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold text-fg underline decoration-line-2 underline-offset-4 hover:decoration-accent">
            {t.moreCta}
          </a>
        </p>
      </div>
    </section>
  );
}
