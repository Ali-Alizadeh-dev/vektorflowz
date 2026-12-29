import type { Dict } from "@/lib/i18n";
import { TOOLS } from "@/lib/tools";
import { SectionHead, ToolLogo } from "./ui";

/** So viele Apps zeigt das Handy (7 Reihen) */
const MOBILE = 28;

/** App-Wand statt Liste: keine Linien, kein „Geplant“, keine Sätze darüber, was fehlt (Ali, 29.12.2026). */
export default function Integrations({ t }: { t: Dict["integrations"] }) {
  return (
    <section id="integrationen" className="sec sec-paper">
      <div className="wrap">
        <SectionHead title={t.title} sub={t.sub} />
        <ul className="app-wall head-gap grid grid-cols-4 gap-x-2 gap-y-6 sm:grid-cols-6 md:gap-y-8 lg:grid-cols-10">
          {TOOLS.map((x, k) => (
            <li key={x.id} className={`flex-col items-center gap-2.5 text-center ${k < MOBILE ? "flex" : "hidden sm:flex"}`}>
              <span className="app-tile" aria-hidden><ToolLogo id={x.id} size={x.wide ? 42 : 28} /></span>
              <span className="text-[13px] leading-[17px] text-muted lg:whitespace-nowrap">{x.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
