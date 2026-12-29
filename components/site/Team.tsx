"use client";

import { useState } from "react";
import { Check, ArrowUp } from "lucide-react";
import { DEPARTMENTS, type DeptId } from "@/lib/departments";
import { fmt, type Dict } from "@/lib/i18n";
import { tool } from "@/lib/tools";
import { useActive, useLoop, useReducedMotion } from "@/lib/motion";
import AgentFigure, { arbeitVon, type Tut } from "./AgentFigure";
import { Answer, SectionHead, ToolLogo } from "./ui";

const IDS = DEPARTMENTS.map((d) => d.id) as DeptId[];

export default function Team({ t, depts }: { t: Dict["team"]; depts: Dict["depts"] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [d, setD] = useState(0);
  const [j, setJ] = useState(0);
  const [phase, setPh] = useState(0);
  const ph = reduced ? 9 : phase; // wenig Bewegung: gleich die fertige Antwort
  const [start, setStart] = useState({ d: 0, j: 0, n: 0 });

  useLoop(
    active && !reduced,
    async (sleep) => {
      let dd = start.d, jj = start.j;
      for (;;) {
        setD(dd);
        setJ(jj);
        setPh(0);
        await sleep(450);
        for (const [p, ms] of [[1, 800], [2, 600], [3, 1100], [4, 1100], [5, 400], [6, 2000], [7, 3600]] as const) {
          setPh(p);
          await sleep(ms);
        }
        jj++;
        if (jj > 2) {
          jj = 0;
          dd = (dd + 1) % IDS.length;
        }
      }
    },
    [start],
  );

  const choose = (nd: number, nj: number) => {
    setD(nd);
    setJ(nj);
    setPh(0);
    setStart((s) => ({ d: nd, j: nj, n: s.n + 1 }));
  };

  const id = IDS[d];
  const info = depts[id];
  const data = t.depts[id];
  const job = data.jobs[j];
  const working = ph > 0 && ph < 7;
  // Erst nachdenken, dann die Schritte (nachsehen; der erste Job heißt bei manchen „sortieren“), dann die Antwort schreiben
  const steps: Tut = j === 0 && arbeitVon(id) === "sortieren" ? "sortieren" : "recherchieren";
  const tut: Tut = !working ? "ruhe" : ph < 3 ? "denken" : ph < 6 ? steps : "schreiben";

  return (
    <section id="agenten" className="sec sec-paper">
      <div className="wrap">
        <SectionHead title={t.title} sub={t.sub} />

        <div ref={ref} className="mt-12">
          {/* Abteilungs-Tabs */}
          <div className="scroll-x -mx-4 flex gap-1 overflow-x-auto px-4 md:mx-0 md:justify-between md:px-0">
            {IDS.map((x, k) => (
              <button
                key={x}
                type="button"
                aria-pressed={k === d}
                onClick={() => choose(k, 0)}
                className={`flex w-[104px] flex-none flex-col items-center gap-2 rounded-[14px] px-2 py-3 text-[14px] font-medium transition-colors md:w-auto md:flex-1 ${k === d ? "bg-surface-2 text-fg" : "text-muted hover:text-fg"}`}
              >
                <AgentFigure dept={x} size={52} />
                {depts[x].name}
              </button>
            ))}
          </div>

          {/* App-Fenster */}
          <div className="panel mt-5 overflow-hidden">
            <header className="flex items-center gap-3 border-b border-line px-5 py-4">
              <AgentFigure dept={id} size={52} tut={tut} bald={active && [steps, "schreiben"]} />
              <span className="min-w-0 flex-1">
                <b className="block text-[1rem] font-semibold">{info.agent}</b>
                <span className="block truncate text-[0.85rem] text-muted">{info.line}</span>
              </span>
              <span className="inline-flex flex-none items-center gap-2 text-[0.85rem] text-muted">
                {working && <span className="spinner" />}
                <span className={working ? "hidden min-[390px]:inline" : ""}>{working ? t.working : t.done}</span>
              </span>
            </header>

            <div className="grid md:grid-cols-[1fr_290px]">
              {/* Chat; Höhe reicht für die längste Antwort, damit die Seite beim Laufen nicht hüpft */}
              <div className="flex min-h-[590px] flex-col p-5 sm:min-h-[544px] lg:min-h-[470px]">
                <div className="flex-1 space-y-4">
                  {ph >= 1 && (
                    <div className="t-in flex items-end justify-end gap-2">
                      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-surface-3 px-4 py-2.5 text-[0.95rem]">
                        {job.prompt}
                      </div>
                      <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-surface-3 text-[0.62rem] font-semibold text-muted">{t.user}</span>
                    </div>
                  )}
                  {ph >= 2 && (
                    <div className="t-in space-y-3">
                      <div className="flex items-center gap-2 text-[0.82rem]">
                        <AgentFigure dept={id} size={30} tut={tut} />
                        <b className="font-semibold">{info.agent}</b>
                      </div>
                      {ph >= 3 && (
                        <div>
                          <span className="eyebrow">{t.used}</span>
                          <div className="mt-2 space-y-1.5">
                            {job.steps.map(([tid, label, n], k) =>
                              ph >= 3 + k ? (
                                <span key={k} className="t-in flex items-center gap-2.5 text-[0.88rem] text-fg/85">
                                  <ToolLogo id={tid} size={14} /> {label} <span className="text-muted-2">{n}</span>
                                  {ph > 3 + k ? <Check size={12} className="text-accent" /> : <span className="spinner" />}
                                </span>
                              ) : null,
                            )}
                          </div>
                        </div>
                      )}
                      {ph >= 6 && (
                        <p key={`${d}-${j}-${start.n}`} className="text-[0.95rem] leading-relaxed">
                          <Answer text={job.a} animate={!reduced} step={0.035} />
                        </p>
                      )}
                      {ph >= 7 && (
                        <div className="panel-2 t-in p-4">
                          <b className="flex items-center gap-2 text-[0.9rem] font-semibold"><Check size={15} className="text-accent" aria-hidden /> {job.result}</b>
                          <ul className="mt-1.5 space-y-0.5 text-[0.88rem] text-muted">
                            {job.lines.map((l) => <li key={l}>{l}</li>)}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}
                </div>
                <div className="mt-4 flex h-11 items-center rounded-full border border-line bg-surface-2 pl-4 pr-1.5 text-[0.85rem] text-muted-2">
                  <span className="flex-1 truncate">{fmt(t.message, { agent: info.agent })}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-surface-3"><ArrowUp size={14} /></span>
                </div>
              </div>

              {/* Seitenleiste */}
              <aside className="min-h-[386px] space-y-6 border-t border-line p-5 md:min-h-0 md:border-l md:border-t-0">
                <div>
                  <span className="eyebrow">{t.startWith}</span>
                  <ul className="-mx-3 mt-2 space-y-0.5">
                    {data.jobs.map((jb, k) => {
                      const on = k === j;
                      return (
                        <li key={k}>
                          <button
                            type="button"
                            onClick={() => choose(d, k)}
                            aria-pressed={on}
                            className={`flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2.5 text-left text-[0.92rem] leading-snug transition-colors ${on ? "bg-surface-3 text-fg" : "text-muted hover:text-fg"}`}
                          >
                            <span className="flex-1">{jb.title}</span>
                            {on && working && <span className="spinner" />}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div>
                  <span className="eyebrow">{t.worksWith}</span>
                  <ul className="mt-3 space-y-2.5 text-[0.92rem] text-muted">
                    {data.tools.map((x) => <li key={x} className="flex items-center gap-2.5"><ToolLogo id={x} size={16} /> {x === "file" ? t.files : tool(x).name}</li>)}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
