"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { DEPARTMENTS, type DeptId } from "@/lib/departments";
import { fmt, type Dict } from "@/lib/i18n";
import { tool } from "@/lib/tools";
import { useActive, useLoop, useReducedMotion } from "@/lib/motion";
import AgentFigure, { arbeitVon } from "./AgentFigure";
import { SectionHead, ToolLogo } from "./ui";

const CONNECT = ["gmail", "notion", "stripe", "monday"];

type V = { t: Dict["how"]; names: string[] };

/* 1 · Ein Mauszeiger klickt nacheinander auf „Verbinden“. */
function ConnectVisual({ t }: V) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [done, setDone] = useState(0);
  const [cur, setCur] = useState(-1);

  useLoop(active && !reduced, async (sleep) => {
    for (;;) {
      setDone(0);
      setCur(-1);
      await sleep(700);
      for (let k = 0; k < CONNECT.length; k++) {
        setCur(k);
        await sleep(700);
        setDone(k + 1);
        await sleep(500);
      }
      setCur(-1);
      await sleep(2000);
    }
  });

  const shown = reduced ? 4 : done;
  return (
    <div ref={ref} className="relative h-[250px] overflow-hidden px-6 pt-6">
      <span className="eyebrow">{t.connectLabel}</span>
      <div className="relative mt-3">
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute right-3 top-5 z-10 h-5 w-5 transition-[transform,opacity] duration-500 ease-out"
          style={{ transform: `translateY(${(cur < 0 ? 3 : cur) * 46}px)`, opacity: cur >= 0 ? 1 : 0 }}
          aria-hidden
        >
          <path d="M4 2.5 19.5 11l-6.6 1.6L9.6 19z" fill="#fff" stroke="#0e1013" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <ul className="divide-y divide-line">
          {CONNECT.map((id, k) => {
            const on = k < shown;
            return (
              <li key={id} className="flex h-[46px] items-center gap-3">
                <ToolLogo id={id} size={16} />
                <span className="flex-1 truncate text-[14px] font-medium">{tool(id).name}</span>
                <span className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 text-[12.5px] font-medium transition-colors duration-300 ${on ? "text-accent" : "bg-surface-3 text-fg"}`}>
                  {on ? <Check size={13} aria-hidden /> : <Plus size={13} aria-hidden />}
                  {on ? t.connected : t.connect}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* 2 · Die acht Agenten bekommen nacheinander ihre Abteilung. */
function SetupVisual({ t, names }: V) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [n, setN] = useState(0);

  useLoop(active && !reduced, async (sleep) => {
    for (;;) {
      setN(0);
      await sleep(500);
      for (let k = 1; k <= 8; k++) {
        setN(k);
        await sleep(420);
      }
      await sleep(2000);
    }
  });

  const shown = reduced ? 8 : n;
  return (
    <div ref={ref} className="h-[250px] px-6 pt-6">
      <span className="eyebrow flex justify-between gap-3">
        {t.auditLabel} <span className="tabular-nums">{fmt(t.audited, { n: shown })}</span>
      </span>
      <ul className="mt-5 grid grid-cols-4 gap-x-1 gap-y-5">
        {DEPARTMENTS.map((d, k) => (
          <li key={d.id} className={`flex flex-col items-center min-w-0 gap-2 text-center text-[12px] transition-[opacity,filter] duration-500 ${k < shown ? "text-fg/85" : "text-muted-2 opacity-45 grayscale"}`}>
            <AgentFigure dept={d.id} size={48} />
            <span className="whitespace-nowrap">{names[k]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* 3 · Agenten-Zeilen wechseln von „Wartet“ über „Läuft“ zu „Fertig“. */
function WorkVisual({ t }: V) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [st, setSt] = useState<number[]>([0, 0, 0]);

  useLoop(active && !reduced, async (sleep) => {
    for (;;) {
      setSt([0, 0, 0]);
      await sleep(600);
      for (let k = 0; k < 3; k++) {
        setSt((s) => s.map((v, j) => (j === k ? 1 : v)));
        await sleep(1500);
        setSt((s) => s.map((v, j) => (j === k ? 2 : v)));
        await sleep(350);
      }
      await sleep(2500);
    }
  });

  return (
    <div ref={ref} className="h-[250px] px-6 pt-6">
      <span className="eyebrow">{t.workLabel}</span>
      <ul className="mt-3 divide-y divide-line">
        {t.workRows.map((r, k) => {
          const dept = r.dept as DeptId;
          const s = reduced ? 2 : st[k];
          return (
            <li key={k} className="flex h-[60px] items-center gap-3">
              <AgentFigure dept={dept} size={46} tut={s === 1 ? arbeitVon(dept) : "ruhe"} bald={active && [arbeitVon(dept)]} />
              <span className="min-w-0 flex-1">
                <b className="block truncate text-[14px] font-medium">{r.job}</b>
                {s === 2 && <span className="t-in block truncate text-[13px] text-muted">{r.result}</span>}
              </span>
              <span className={`flex flex-none items-center gap-1.5 text-[13px] ${s === 2 ? "text-accent" : "text-muted-2"}`}>
                {s === 1 && <span className="spinner" />}
                {s === 2 && <Check size={13} aria-hidden />}
                {s === 0 ? t.status.queued : s === 1 ? t.status.working : t.status.done}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const VISUALS = [ConnectVisual, SetupVisual, WorkVisual];

export default function HowItWorks({ t, names }: { t: Dict["how"]; names: string[] }) {
  return (
    <section id="ablauf" className="sec sec-paper">
      <div className="wrap">
        <SectionHead title={t.title} />
        <ol className="head-gap grid gap-10 md:grid-cols-3 md:gap-6">
          {t.steps.map((s, k) => {
            const Visual = VISUALS[k];
            return (
              <li key={k}>
                <div className="panel">
                  <Visual t={t} names={names} />
                </div>
                <h3 className="mt-6 text-[19px] font-semibold tracking-[-0.02em]"><span className="text-muted-2">{k + 1}.</span> {s.title}</h3>
                <p className="mt-2 text-[15.5px] leading-[1.6] text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
