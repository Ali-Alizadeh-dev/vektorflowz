import type { Dict } from "@/lib/i18n";
import { TOOLS } from "@/lib/tools";
import { SectionHead, ToolLogo } from "./ui";

export default function Integrations({ t }: { t: Dict["integrations"] }) {
  return (
    <section id="integrationen" className="sec sec-paper">
      <div className="wrap">
        <SectionHead title={t.title} sub={t.sub} />
        <ul className="rv head-gap grid grid-cols-2 gap-x-6 sm:grid-cols-3 lg:grid-cols-4">
          {TOOLS.map((x) => (
            <li key={x.id} className="flex min-h-[60px] items-center gap-3 border-t border-line py-3 text-[15px]">
              <ToolLogo id={x.id} size={20} />
              <span className="min-w-0 flex-1 font-medium">{x.id === "imap" ? t.otherMail : x.name}</span>
              {x.planned && <span className="flex-none text-[13px] text-muted-2">{t.planned}</span>}
            </li>
          ))}
        </ul>
        <p className="rv mt-8 text-[15px] text-muted">
          {t.missingTitle} {t.missingText} <a href="#kontakt" className="link">{t.missingCta}</a>
        </p>
      </div>
    </section>
  );
}
