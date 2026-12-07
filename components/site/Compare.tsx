"use client";

import { useState } from "react";
import { Brain, Check, User, X } from "lucide-react";
import { DEPARTMENTS } from "@/lib/departments";
import { fmt, type Dict } from "@/lib/i18n";
import { useActive, useLoop, useReducedMotion } from "@/lib/motion";
import { PRODUCT } from "@/lib/site";
import PixelAvatar from "./PixelAvatar";
import { SectionHead, ToolLogo } from "./ui";

/*
 * Ohne / Mit Solvo OS (Alis Wunsch 07.12.2026, Vorbild für die Idee: skilltreeos.ai „The hard way“).
 * Ohne: Tools und KI-Anbieter liegen verstreut in eigenen Browserfenstern, in jedes KI-Fenster
 * tippen Sie dieselbe Erklärung Ihrer Firma. Mit: alles zieht in ein Fenster, KI-Modelle und
 * Tools hängen daran, und alle Agenten teilen dasselbe Firmenwissen.
 * Positionen in Prozent der Bühne: o = verstreut (om auf dem Handy), m = Reihe unter dem Fenster, r = Drehung.
 */
const TOOLS = [
  { id: "openai", url: "chatgpt.com", ai: true, o: [16, 20], om: [28, 11], r: -4, m: 9 },
  { id: "claude", url: "claude.ai", ai: true, o: [45, 14], om: [70, 21], r: 3, m: 18 },
  { id: "gemini", url: "gemini.google.com", ai: true, o: [83, 19], om: [30, 33], r: -3, m: 27 },
  { id: "gmail", url: "mail.google.com", ai: false, o: [69, 41], om: [76, 41], r: 4, m: 41, badge: 12 },
  { id: "slack", url: "app.slack.com", ai: false, o: [16, 55], om: [22, 58], r: 3, m: 50, badge: 5 },
  { id: "hubspot", url: "app.hubspot.com", ai: false, o: [87, 64], om: [78, 63], r: -5, m: 59 },
  { id: "googlesheets", url: "docs.google.com", ai: false, o: [39, 81], om: [40, 76], r: -3, m: 68 },
  { id: "datev", url: "datev.de", ai: false, o: [66, 84], om: [76, 85], r: 4, m: 77, badge: 2 },
  { id: "notion", url: "notion.so", ai: false, o: [12, 88], om: [22, 90], r: -2, m: 86 },
];
const AI = TOOLS.filter((x) => x.ai).length;
const ROW = 88;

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
  const [ai, setAi] = useState(-1); // KI-Fenster, in das gerade getippt wird
  const [typed, setTyped] = useState("");
  const [count, setCount] = useState(0); // wie oft die Firma schon erklärt wurde

  /*
   * Ablauf: ohne → in jedes KI-Fenster dieselbe Erklärung tippen (Zähler 1×, 2×, 3×)
   * → mit: alles ordnet sich in Solvo OS, reihum bekommt ein Agent Wissen → wieder ohne.
   * Nach einem Klick auf den Schalter bleibt der gewählte Zustand stehen.
   */
  useLoop(
    active && !reduced,
    async (sleep) => {
      if (on) {
        for (let n = 1; ; n++) {
          await sleep(1500);
          setK((v) => v + 1);
          if (auto && n >= 6) return setOn(false);
        }
      }
      setAi(-1);
      setTyped("");
      setCount(0);
      await sleep(auto ? 1100 : 400);
      for (;;) {
        for (let i = 0; i < AI; i++) {
          setAi(i);
          setTyped("");
          await sleep(380);
          for (let c = 1; c <= t.context.length; c++) {
            setTyped(t.context.slice(0, c));
            await sleep(24 + Math.random() * 18);
          }
          setCount(i + 1);
          await sleep(520);
        }
        setAi(AI);
        if (auto) {
          await sleep(900);
          return setOn(true);
        }
        await sleep(2600);
        setAi(-1);
        setCount(0);
        await sleep(500);
      }
    },
    [on, auto],
  );

  const pick = (v: boolean) => {
    setAuto(false);
    setOn(v);
  };

  const lit = k % AGENTS.length;
  // Ohne Bewegung: alle KI-Fenster zeigen die Erklärung schon fertig
  const step = reduced ? AI : ai;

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
            {TOOLS.flatMap((x) =>
              (["o", "om"] as const).map((key) => {
                const [ox, oy] = x[key];
                const cx = (50 + ox) / 2 + (oy - 50) * 0.45;
                const cy = (50 + oy) / 2 - (ox - 50) * 0.45;
                return <path key={x.id + key} className={key} d={`M50 50 Q${cx} ${cy} ${ox} ${oy}`} vectorEffect="non-scaling-stroke" />;
              }),
            )}
          </svg>

          {/* Mit: KI-Modelle und Tools hängen am selben Fenster */}
          <svg className="cmp-links" viewBox="0 0 100 100" preserveAspectRatio="none">
            {TOOLS.map((x) => (
              <path key={x.id} d={`M${x.m} ${ROW - 4} L${50 + (x.m - 50) * 0.7} 79`} vectorEffect="non-scaling-stroke" />
            ))}
            <path d="M50 11 L50 15" vectorEffect="non-scaling-stroke" />
          </svg>
          <span className="cmp-row-label" style={{ left: "18%" }}>{t.models}</span>
          <span className="cmp-row-label" style={{ left: "63.5%" }}>{t.tools}</span>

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

          {TOOLS.map((x, i) => {
            const typing = x.ai && i === step;
            const text = x.ai ? (i < step ? t.context : typing ? typed : "") : "";
            return (
              <div
                key={x.id}
                className={`cmp-card ${x.ai ? "ai" : ""} ${typing && !on ? "typing" : ""}`}
                style={{
                  ["--ox" as string]: x.o[0],
                  ["--oy" as string]: x.o[1],
                  ["--oxm" as string]: x.om[0],
                  ["--oym" as string]: x.om[1],
                  ["--or" as string]: x.r,
                  ["--mx" as string]: x.m,
                  ["--my" as string]: ROW,
                  ["--d" as string]: `${i * 0.05}s`,
                  ["--b" as string]: `${-i * 0.7}s`,
                }}
              >
                <div className="cmp-win">
                  <div className="cmp-bar">
                    <span className="flex flex-none gap-[3px]"><i className="cmp-dot sm" /><i className="cmp-dot sm" /><i className="cmp-dot sm" /></span>
                    <span className="cmp-url"><ToolLogo id={x.id} size={10} /> <span className="truncate">{x.url}</span></span>
                  </div>
                  {x.ai ? (
                    <>
                      <span className="cmp-greet">{t.greet}</span>
                      <span className={`cmp-input ${text ? "" : "empty"}`}>
                        <span className="cmp-input-text">{text || "…"}{typing && !on && <span className="caret" />}</span>
                      </span>
                    </>
                  ) : (
                    <span className="cmp-lines"><i className="w-[80%]" /><i className="w-[55%]" /><i className="w-[68%]" /></span>
                  )}
                  {x.badge && <span className="cmp-badge">{x.badge}</span>}
                </div>
                <div className="cmp-tile"><ToolLogo id={x.id} size={20} /></div>
              </div>
            );
          })}

          <div className="cmp-you">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-surface-3"><User size={13} /></span>
            {t.you}
            <span className="cmp-q" style={{ left: "-14px", top: "-12px" }}>?</span>
            <span className="cmp-q" style={{ right: "-12px", top: "-16px", animationDelay: ".6s" }}>?</span>
            <span className="cmp-q" style={{ right: "-20px", bottom: "-10px", animationDelay: "1.2s" }}>?</span>
            <span key={count} className={`cmp-count ${(reduced ? AI : count) > 0 ? "show" : ""}`}>{fmt(t.explained, { n: reduced ? AI : count })}</span>
          </div>
        </div>

        <div className="rv mt-4 grid gap-3 md:grid-cols-2">
          {[false, true].map((v) => (
            <div key={String(v)} className={`panel p-5 transition-[opacity,border-color] duration-500 md:p-6 ${on === v ? "!border-line-2 opacity-100" : "opacity-55"}`}>
              <b className={`inline-flex h-7 items-center rounded-full px-3 text-[12px] font-semibold uppercase tracking-[0.12em] ${v ? "bg-accent/10 text-accent" : "bg-[#fb7185]/10 text-[#fb7185]"}`}>{v ? t.on : t.off}</b>
              <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.5] text-muted">
                {(v ? t.onList : t.offList).map(([lead, text]) => (
                  <li key={lead} className="flex gap-2.5">
                    {v ? <Check size={16} className="mt-[3px] flex-none text-accent" /> : <X size={16} className="mt-[3px] flex-none text-[#fb7185]" />}
                    <span><b className="font-semibold text-fg">{lead}</b> {text}</span>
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
