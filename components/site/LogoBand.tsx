import { tool } from "@/lib/tools";
import { ToolLogo } from "./ui";

const LOGOS = ["microsoft365", "gmail", "teams", "slack", "salesforce", "notion", "stripe", "ionos"];

/** Eine ruhige Zeile statt zweier Laufbänder. Alle Apps stehen im Abschnitt „Integrationen“. */
export default function LogoBand({ label, all }: { label: string; all: string }) {
  return (
    <section className="border-y border-line py-7" aria-label={label}>
      <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-4 text-[14.5px]">
        <span className="w-full text-muted-2 md:w-auto">{label}</span>
        <ul className="flex flex-wrap items-center gap-x-6 md:flex-1 md:gap-x-7 gap-y-3 text-muted">
          {LOGOS.map((id) => (
            <li key={id} className="inline-flex items-center gap-2 grayscale">
              <ToolLogo id={id} size={16} /> {tool(id).name}
            </li>
          ))}
        </ul>
        <a href="#integrationen" className="link">{all}</a>
      </div>
    </section>
  );
}
