import { Plus } from "lucide-react";
import type { Dict } from "@/lib/i18n";
import { SITE } from "@/lib/site";
import { SectionHead } from "./ui";

export function DataSafety({ t }: { t: Dict["data"] }) {
  return (
    <section className="sec sec-paper">
      <div className="wrap">
        <SectionHead title={t.title} />
        <dl className="rv head-gap grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {t.items.map(([h, p]) => (
            <div key={h} className="border-t border-line-2 pt-5">
              <dt className="text-[18px] font-semibold tracking-[-0.015em]">{h}</dt>
              <dd className="mt-2 max-w-[440px] text-[16px] leading-[1.6] text-muted">{p}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function FAQ({ t }: { t: Dict["faq"] }) {
  return (
    <section id="faq" className="sec">
      <div className="wrap grid gap-x-16 lg:grid-cols-[300px_minmax(0,1fr)]">
        <SectionHead title={t.title} />
        <div className="rv mt-9 divide-y lg:mt-0 divide-line border-y border-line">
          {t.items.map(([q, a]) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[1.05rem] font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <span className="flex-none text-muted transition-transform duration-200 group-open:rotate-45">
                  <Plus size={18} aria-hidden />
                </span>
              </summary>
              <p className="pb-6 pr-12 text-[0.97rem] leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
        <p className="rv mt-8 text-[0.95rem] text-muted lg:col-start-2">
          {t.more}{" "}
          <a href={`mailto:${SITE.email}`} className="font-semibold text-fg underline decoration-line-2 underline-offset-4 hover:decoration-accent">
            {t.moreCta}
          </a>
        </p>
      </div>
    </section>
  );
}
