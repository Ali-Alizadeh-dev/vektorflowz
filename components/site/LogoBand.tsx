import { tool } from "@/lib/tools";
import { ToolLogo } from "./ui";

const ROW_A = ["gmail", "notion", "stripe", "monday", "ionos", "linkedin", "fireflies"];
const ROW_B = ["paypal", "gmx", "todoist", "strato", "miro", "webde", "wix"];
/** So oft steht jede Reihe in einer Hälfte des Laufbands, damit es auch breite Bildschirme ohne Lücke füllt. */
const REPEAT = 4;

function Row({ ids, reverse, dur }: { ids: string[]; reverse?: boolean; dur: string }) {
  const list = Array.from({ length: REPEAT * 2 }, () => ids).flat();
  return (
    <div className="edge-fade overflow-hidden">
      <div className={`marquee-track gap-3 py-1.5 ${reverse ? "rev" : ""}`} style={{ ["--dur" as string]: dur }}>
        {list.map((id, k) => (
          <span key={k} className="chip h-10 gap-2.5 px-4 text-[0.88rem] text-fg/85" aria-hidden={k >= ids.length}>
            <ToolLogo id={id} size={16} />
            {tool(id).name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function LogoBand({ label }: { label: string }) {
  return (
    <section className="border-y border-line bg-[#0b0c0e] pb-11 pt-14" aria-label={label}>
      <p className="mb-6 text-center text-[0.85rem] text-muted">{label}</p>
      <div className="space-y-2">
        <Row ids={ROW_A} dur="280s" />
        <Row ids={ROW_B} dur="320s" reverse />
      </div>
    </section>
  );
}
