"use client";

import { useState } from "react";
import { Brain, Check, User, X } from "lucide-react";
import { DEPARTMENTS } from "@/lib/departments";
import type { Dict } from "@/lib/i18n";
import { useActive, useLoop, useReducedMotion } from "@/lib/motion";
import { PRODUCT } from "@/lib/site";
import PixelAvatar from "./PixelAvatar";
import { SectionHead, ToolLogo } from "./ui";

/*
 * Ohne / Mit Solvo OS (Alis Wunsch 07.12.2026): ohne liegen Tools und KI-Anbieter
 * verstreut in eigenen Fenstern, mit ziehen sie in ein Fenster, und alle Agenten
 * teilen dasselbe Firmenwissen. Positionen in Prozent der Bühne:
 * o = verstreut (ohne), m = Reihe unter dem Fenster (mit). r = Drehung im Chaos.
 */
const TOOLS = [
  { id: "openai", ai: true, o: [15, 20], r: -4, badge: 0 },
  { id: "claude", ai: true, o: [42, 13], r: 3, badge: 0 },
  { id: "gemini", ai: true, o: [85, 17], r: -3, badge: 0 },
  { id: "gmail", ai: false, o: [66, 34], r: 4, badge: 12 },
  { id: "slack", ai: false, o: [17, 56], r: 3, badge: 5 },
  { id: "hubspot", ai: false, o: [86, 58], r: -5, badge: 0 },
  { id: "googlesheets", ai: false, o: [38, 80], r: -3, badge: 0 },
  { id: "datev", ai: false, o: [67, 83], r: 4, badge: 2 },
  { id: "notion", ai: false, o: [11, 88], r: -2, badge: 0 },
].map((t, k) => ({ ...t, m: [10 + k * 10, 91] }));

const NAMES: Record<string, string> = {
  openai: "ChatGPT", claude: "Claude", gemini: "Gemini", gmail: "Gmail", slack: "Slack",
  hubspot: "HubSpot", googlesheets: "Google Sheets", datev: "DATEV", notion: "Notion",
};

// Agenten auf einer Ellipse um das Firmenwissen (Prozent der Fensterfläche)
const AGENTS = [-120, -60, -20, 20, 60, 120, 160, 200].map((a) => {
  const r = (a * Math.PI) / 180;
  return [50 + 38 * Math.cos(r), 46 + 36 * Math.sin(r)];
});
const CORE = [50, 46];

export default function Compare({ t, depts }: { t: Dict["compare"]; depts: Dict["depts"] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [on, setOn] = useState(false);
  const [auto, setAuto] = useState(true);
  const [k, setK] = useState(0);

  // Von allein: erst das Durcheinander, dann ordnet sich alles in Solvo OS ein
  useLoop(
    active && auto && !reduced,
    async (sleep) => {
      await sleep(1400);
      for (;;) {
        setOn(true);
        await sleep(9000);
        setOn(false);
        await sleep(4500);
      }
    },
    [auto],
  );

  // Im Fenster bekommt reihum ein Agent Wissen, darunter wechselt das Stichwort
  useLoop(
    active && on && !reduced,
    async (sleep) => {
      for (;;) {
        await sleep(1500);
        setK((v) => v + 1);
      }
    },
    [on],
  );

  const pick = (v: boolean) => {
    setAuto(false);
    setOn(v);
  };

  const lit = k % AGENTS.length;

  return (
    <section id="vergleich" className="sec">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} />

        <div className="rv mt-10 flex justify-center">
          <div className="inline-flex rounded-full border border-line bg-surface-2 p-1" role="group">
            {[false, true].map((v) => (
              <button
                key={String(v)}
                type="button"
                onClick={() => pick(v)}
                aria-pressed={on === v}
                className={`h-9 rounded-full px-4 text-[0.86rem] font-semibold transition-colors ${on === v ? (v ? "bg-accent text-on-accent" : "bg-fg text-on-accent") : "text-muted hover:text-fg"}`}
              >
                {v ? t.on : t.off}
              </button>
            ))}
          </div>
        </div>

        <div ref={ref} data-on={on ? "1" : "0"} className="cmp-stage rv mt-6" aria-hidden>
          {/* Ohne: wirre Wege von Ihnen zu jedem Fenster */}
          <svg className="cmp-tangle" viewBox="0 0 100 100" preserveAspectRatio="none">
            {TOOLS.map((x) => {
              const [ox, oy] = x.o;
              const cx = (50 + ox) / 2 + (oy - 50) * 0.45;
              const cy = (50 + oy) / 2 - (ox - 50) * 0.45;
              return <path key={x.id} d={`M50 50 Q${cx} ${cy} ${ox} ${oy}`} vectorEffect="non-scaling-stroke" />;
            })}
          </svg>

          {/* Mit: jedes Tool hängt am selben Fenster */}
          <svg className="cmp-links" viewBox="0 0 100 100" preserveAspectRatio="none">
            {TOOLS.map((x) => (
              <path key={x.id} d={`M${x.m[0]} ${x.m[1] - 4} L${50 + (x.m[0] - 50) * 0.7} 79`} vectorEffect="non-scaling-stroke" />
            ))}
            <path d="M50 11 L50 15" vectorEffect="non-scaling-stroke" />
          </svg>

          <div className="cmp-os">
            <div className="flex h-10 flex-none items-center gap-2 border-b border-line px-3.5">
              <span className="flex gap-1.5"><i className="cmp-dot" /><i className="cmp-dot" /><i className="cmp-dot" /></span>
              <b className="ml-1.5 text-[13px] font-semibold">{PRODUCT}</b>
              <span className="ml-auto flex items-center gap-2 text-[12px] font-medium text-muted">
                <span className="live-dot" /> {t.agents}
              </span>
            </div>
            <div className="relative flex-1">
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                {AGENTS.map(([x, y], i) => (
                  <path
                    key={i}
                    d={`M${CORE[0]} ${CORE[1]} L${x} ${y}`}
                    vectorEffect="non-scaling-stroke"
                    className={`cmp-flow ${i === lit && on ? "lit" : ""}`}
                    style={{ stroke: DEPARTMENTS[i].color }}
                  />
                ))}
              </svg>
              {AGENTS.map(([x, y], i) => (
                <span key={i} className="cmp-agent" style={{ left: `${x}%`, top: `${y}%` }}>
                  <PixelAvatar i={i} size={40} glow={i === lit && on} state={i === lit && on ? "working" : "idle"} />
                  <span className="cmp-agent-name">{depts[DEPARTMENTS[i].id].name}</span>
                </span>
              ))}
              <span className="cmp-core" style={{ left: `${CORE[0]}%`, top: `${CORE[1]}%` }}>
                <span className="cmp-core-orb"><Brain size={26} strokeWidth={1.8} /></span>
                <span className="cmp-core-label">{t.memory}</span>
                <span key={k % t.facts.length} className="cmp-fact t-in">{t.facts[k % t.facts.length]}</span>
              </span>
            </div>
          </div>

          {TOOLS.map((x, i) => (
            <div
              key={x.id}
              className="cmp-card"
              style={{
                ["--ox" as string]: x.o[0],
                ["--oy" as string]: x.o[1],
                ["--or" as string]: x.r,
                ["--mx" as string]: x.m[0],
                ["--my" as string]: x.m[1],
                ["--d" as string]: `${i * 0.05}s`,
                ["--b" as string]: `${-i * 0.7}s`,
              }}
            >
              <div className="cmp-win">
                <div className="flex items-center gap-1.5">
                  <span className="flex gap-1"><i className="cmp-dot sm" /><i className="cmp-dot sm" /><i className="cmp-dot sm" /></span>
                  <span className="ml-1 flex-none"><ToolLogo id={x.id} size={13} /></span>
                  <b className="truncate text-[11.5px] font-semibold">{NAMES[x.id]}</b>
                </div>
                {x.ai ? (
                  <span className="cmp-newchat">{t.newChat}</span>
                ) : (
                  <span className="mt-2.5 block space-y-1.5"><i className="cmp-line w-[80%]" /><i className="cmp-line w-[55%]" /><i className="cmp-line hidden w-[68%] sm:block" /></span>
                )}
                {x.badge > 0 && <span className="cmp-badge">{x.badge}</span>}
              </div>
              <div className="cmp-tile"><ToolLogo id={x.id} size={20} /></div>
            </div>
          ))}

          <div className="cmp-you">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-surface-3"><User size={13} /></span>
            {t.you}
            <span className="cmp-q" style={{ left: "-14px", top: "-12px" }}>?</span>
            <span className="cmp-q" style={{ right: "-12px", top: "-16px", animationDelay: ".6s" }}>?</span>
            <span className="cmp-q" style={{ right: "-20px", bottom: "-10px", animationDelay: "1.2s" }}>?</span>
          </div>
        </div>

        <div className="rv mt-4 grid gap-3 md:grid-cols-2">
          {[false, true].map((v) => (
            <div key={String(v)} className={`panel p-5 transition-[opacity,border-color] duration-500 ${on === v ? "!border-line-2 opacity-100" : "opacity-55"}`}>
              <b className="text-[15px] font-semibold">{v ? t.on : t.off}</b>
              <ul className="mt-3 space-y-2 text-[14.5px] leading-[1.45] text-muted">
                {(v ? t.onList : t.offList).map((s) => (
                  <li key={s} className="flex gap-2.5">
                    {v ? <Check size={16} className="mt-0.5 flex-none text-accent" /> : <X size={16} className="mt-0.5 flex-none text-[#fb7185]" />}
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
