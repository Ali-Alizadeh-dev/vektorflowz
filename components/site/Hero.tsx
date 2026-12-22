"use client";

import { useRef, useState } from "react";
import { ArrowUp, Pause, Play } from "lucide-react";
import { deptIndex, type DeptId } from "@/lib/departments";
import { fmt, type Dict } from "@/lib/i18n";
import { useActive, useLoop, useReducedMotion } from "@/lib/motion";
import PixelAvatar from "./PixelAvatar";
import { Answer, GlassMark, ToolLogo, wordCount } from "./ui";

type Phase = "asking" | "thinking" | "answering" | "done";

/*
 * Links Überschrift und die zwei Wege (Termin, Warteliste), rechts eine einzige ruhige Demo.
 * Die Demo steht beim Laden schon fertig da, fragt gleich darauf die nächste Abteilung und läuft dann durchgehend.
 * Klick auf eine Abteilung startet sofort, der Pause-Knopf hält alles an.
 */
export default function Hero({ t, depts }: { t: Dict["hero"]; depts: Dict["depts"] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [idx, setIdx] = useState(0);
  const [start, setStart] = useState({ i: 0, n: 0 });
  const [phase, setPhase] = useState<Phase>("done");
  const [typed, setTyped] = useState("");
  const [words, setWords] = useState(0);
  const [srcShown, setSrcShown] = useState(9);
  const [run, setRun] = useState(0);
  const last = useRef(0);
  const played = useRef(0);

  useLoop(
    active && !reduced && !paused,
    async (sleep) => {
      // Nur ein frischer Klick startet sofort, sonst bleibt die fertige Antwort erst einmal stehen
      const clicked = start.n > played.current;
      played.current = start.n;
      let i = clicked ? start.i : last.current + 1;
      if (!clicked) {
        setTyped("");
        setPhase("done");
        setSrcShown(9);
        await sleep(2500);
      }
      for (;;) {
        const k = i % t.demos.length;
        const d = t.demos[k];
        last.current = k;
        setIdx(k);
        setRun((r) => r + 1);
        setTyped("");
        setWords(0);
        setSrcShown(0);
        setPhase("asking");
        await sleep(250);
        for (let c = 1; c <= d.q.length; c++) {
          setTyped(d.q.slice(0, c));
          await sleep(26 + Math.random() * 16);
        }
        await sleep(350);
        setTyped("");
        setPhase("thinking");
        await sleep(900);
        setPhase("answering");
        const n = wordCount(d.a);
        for (let w = 1; w <= n; w++) {
          setWords(w);
          await sleep(40 + Math.random() * 18);
        }
        for (let c = 1; c <= d.sources.length; c++) {
          await sleep(120);
          setSrcShown(c);
        }
        setPhase("done");
        await sleep(4500);
        i++;
      }
    },
    [start],
  );

  const pick = (i: number) => {
    setPaused(false);
    last.current = i;
    if (reduced) setIdx(i);
    setStart((s) => ({ i, n: s.n + 1 }));
  };

  const demo = t.demos[idx];
  const di = deptIndex(demo.dept as DeptId);
  const agent = depts[demo.dept as DeptId].agent;
  const busy = phase !== "done";
  const status = phase === "thinking" ? fmt(t.searching, { n: demo.tools.length }) : phase === "answering" ? t.statusAnswering : fmt(t.meta, { n: demo.sources.length });

  return (
    <section id="top" className="pb-20 pt-[92px] md:pb-24 md:pt-[clamp(104px,15vh,150px)]">
      <div className="wrap grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,540px)] lg:gap-14">
        <div>
          <h1 className="text-[clamp(2.1rem,1.5rem+2.7vw,3.5rem)] font-semibold leading-[1.06] tracking-[-0.04em] [text-wrap:balance]">
            {t.titleA} <span className="mt-1 block text-muted md:mt-2">{t.titleB}</span>
          </h1>
          <p className="mt-5 max-w-[470px] text-[16px] leading-[1.55] md:mt-6 text-muted md:text-[18px]">{t.sub}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3 md:mt-8">
            <a href="#kontakt" className="btn btn-primary btn-lg">{t.cta}</a>
            <a href="#warteliste" className="btn btn-ghost btn-lg">{t.cta2}</a>
          </div>
          <p className="mt-4 text-[14px] text-muted-2">{t.note}</p>
        </div>

        <div className="relative isolate min-w-0">
          <GlassMark className="-right-10 -top-14 w-[250px] md:-right-[72px] md:-top-[84px] md:w-[400px]" />
          <div ref={ref} className="panel glass-float overflow-hidden">
            <div className="flex items-center gap-1 border-b border-line p-2">
              <div className="scroll-x flex min-w-0 flex-1 gap-1 overflow-x-auto" role="group" aria-label={t.try}>
                {t.demos.map((d, i) => {
                  const on = i === idx;
                  return (
                    <button
                      key={d.dept}
                      type="button"
                      onClick={() => pick(i)}
                      aria-pressed={on}
                      className={`inline-flex h-10 flex-none items-center gap-2 rounded-[10px] px-2.5 text-[13.5px] font-medium transition-colors ${on ? "bg-surface-3 text-fg" : "text-muted hover:text-fg"}`}
                    >
                      <PixelAvatar i={deptIndex(d.dept as DeptId)} size={22} glow={false} />
                      {depts[d.dept as DeptId].name}
                    </button>
                  );
                })}
              </div>
              {!reduced && (
                <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? t.play : t.pause} className="grid h-10 w-9 flex-none place-items-center rounded-[10px] text-muted-2 transition-colors hover:text-fg">
                  {paused ? <Play size={14} aria-hidden /> : <Pause size={14} aria-hidden />}
                </button>
              )}
            </div>

            <div className="flex min-h-[432px] flex-col gap-5 p-5 min-[390px]:min-h-[388px] sm:min-h-[364px]">
              {phase !== "asking" && (
                <p key={`q${run}`} className={`ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-md bg-surface-3 px-4 py-2.5 text-[15px] leading-[1.45] ${run ? "t-in" : ""}`}>{demo.q}</p>
              )}
              <div className="flex items-start gap-3.5">
                <PixelAvatar i={di} size={44} glow={false} state={busy ? "working" : "idle"} />
                <div className="min-w-0 flex-1">
                  <p className="flex flex-wrap items-baseline gap-x-2.5 text-[14px] leading-[1.5]">
                    <b className="font-semibold">{agent}</b>
                    {phase !== "asking" && <span className="text-[13px] text-muted-2">{status}</span>}
                  </p>
                  {(phase === "answering" || phase === "done") && (
                    <p key={`a${run}`} className="mt-1.5 text-[15px] leading-[1.6] text-fg/90">
                      {phase === "done" ? <Answer text={demo.a} animate={false} /> : <Answer text={demo.a} count={words} />}
                    </p>
                  )}
                  <ul className="mt-4 space-y-1.5">
                    {demo.sources.slice(0, reduced ? 9 : srcShown).map(([id, label], k) => (
                      <li key={`${run}-${k}`} className={`flex items-center gap-2.5 text-[13.5px] text-muted ${run ? "t-in" : ""}`}>
                        <span className="src !m-0">{k + 1}</span>
                        <ToolLogo id={id} size={14} /> <span className="truncate">{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mx-3 mb-3 flex h-[52px] items-center gap-3 rounded-[12px] border border-line-2 bg-field pl-4 pr-1.5" aria-hidden>
              <span className="min-w-0 flex-1 truncate text-[15px]">
                {typed ? <>{typed}<span className="caret" /></> : <span className="text-muted-2">{t.placeholder}</span>}
              </span>
              <span className={`grid h-10 w-10 flex-none place-items-center rounded-[9px] transition-colors duration-200 ${typed ? "bg-fg text-bg" : "bg-surface-3 text-muted"}`}>
                <ArrowUp size={17} />
              </span>
            </div>
        </div>
        </div>
      </div>
    </section>
  );
}
