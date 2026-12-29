"use client";

import { useState } from "react";
import { Check, ArrowUp, Lock, Users as UsersIcon, Gauge, Wallet, ShieldCheck, CircleCheck, Mail, FileText } from "lucide-react";
import type { Dict } from "@/lib/i18n";
import { tool } from "@/lib/tools";
import { useActive, useCountUp, useLoop, useReducedMotion } from "@/lib/motion";
import AgentFigure, { arbeitVon } from "./AgentFigure";
import { Answer, SectionHead, ToolLogo } from "./ui";

type F = Dict["features"];
type Depts = Dict["depts"];

/* Antworten mit Quellen: Frage → Suchschritte → Antwort → Quellenliste */
function AnswersCard({ t }: { t: F["answers"] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [lauf, setStep] = useState(0);
  const step = reduced ? 9 : lauf; // 0 leer, 1 Frage, 2-4 Schritte, 5 Antwort, 6 Quellen
  const [run, setRun] = useState(0);
  useLoop(active && !reduced, async (sleep) => {
    for (;;) {
      setStep(0);
      setRun((r) => r + 1);
      await sleep(500);
      for (let s = 1; s <= 6; s++) {
        setStep(s);
        await sleep(s === 5 ? 1800 : s === 1 ? 900 : 750);
      }
      await sleep(3200);
    }
  });
  return (
    <div ref={ref} className="flex min-h-[545px] flex-col min-[390px]:min-h-[500px] sm:min-h-[434px]">
      <div className="flex-1 space-y-3 overflow-hidden">
        {step >= 1 && <div className="t-in ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-surface-3 px-4 py-2.5 text-[0.88rem]">{t.q}</div>}
        {step >= 2 && (
          <ul className="space-y-1.5">
            {t.steps.map(([id, label, n], k) =>
              step >= 2 + k ? (
                <li key={k} className="t-in flex items-center gap-2.5 text-[0.86rem] text-fg/80">
                  <ToolLogo id={id} size={13} />
                  <span className="flex-1">{label}</span>
                  <span className="text-muted-2">{n}</span>
                  {step > 2 + k ? <Check size={13} className="text-accent" /> : <span className="spinner" />}
                </li>
              ) : null,
            )}
          </ul>
        )}
        {step >= 5 && (
          <div key={run}>
            <p className="t-in flex items-center gap-2 text-[0.82rem] text-muted">{t.answered}</p>
            <p className="mt-2 text-[0.92rem] leading-relaxed"><Answer text={t.a} animate={!reduced} step={0.03} /></p>
          </div>
        )}
        {step >= 6 && (
          <ol className="space-y-1.5">
            {t.sources.map(([a, b], k) => (
              <li key={k} className="t-in panel-2 flex items-center gap-3 !rounded-lg px-3 py-2 text-[0.85rem]" style={{ animationDelay: `${k * 0.08}s` }}>
                <span className="src !m-0">{k + 1}</span>
                <span className="flex-1 truncate">{a}</span>
                <span className="text-muted-2">{b}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="mt-3 flex h-11 items-center rounded-full border border-line bg-surface-2 pl-4 pr-1.5 text-[0.85rem] text-muted-2">
        <span className="flex-1">{t.followup}</span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-surface-3"><ArrowUp size={14} /></span>
      </div>
    </div>
  );
}

/* Ein Agent für jede Abteilung: der arbeitende Agent wechselt */
function AgentsCard({ t, depts, jobs }: { t: F["agents"]; depts: Depts; jobs: string[] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [cur, setCur] = useState(4);
  useLoop(active && !reduced, async (sleep) => {
    for (let i = 4; ; i++) {
      setCur(i % 8);
      await sleep(3200);
    }
  });
  const ids = Object.keys(depts) as (keyof Depts)[];
  return (
    <div ref={ref}>
      <ul className="grid gap-x-8 sm:grid-cols-2">
        {ids.map((id, k) => (
          <li key={id} className="flex h-[76px] items-center gap-4 border-t border-line">
            <AgentFigure dept={id} size={50} tut={k === cur ? arbeitVon(id) : "ruhe"} bald={active && [arbeitVon(id)]} />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[15px] font-medium">{depts[id].agent}</b>
              <span className={`block truncate text-[13.5px] ${k === cur ? "text-accent" : "text-muted-2"}`}>
                {k === cur ? jobs[k] : `${t.counts[k]} ${t.skills}`}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Stufen der KI von Solvomind (Schnell, Ausgewogen, Gründlich): Auswahl wandert, darunter Verteilung der Ausführungen.
   Quelle: solveOS SOLVEOS.md („Modellstufe … alles über die KI von Solvomind“), agent-model-dialog.tsx */
function ModelsCard({ t }: { t: F["models"] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const [sel, setSel] = useState(1);
  useLoop(active, async (sleep) => {
    for (let i = 1; ; i++) {
      setSel(i % 3);
      await sleep(2600);
    }
  });
  const share = [38, 52, 10];
  const colors = ["#c3d5ff", "#7ea6ff", "#2b66f6"];
  return (
    <div ref={ref}>
      <p className="mb-2 text-[0.82rem] text-muted">{t.label}</p>
      <ul className="space-y-1.5">
        {t.levels.map(([name, sub], k) => (
          <li key={name} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-300 ${k === sel ? "border-line-2 bg-surface-3" : "border-line bg-surface-2"}`}>
            <Gauge size={16} className={k === sel ? "text-accent" : "text-muted-2"} aria-hidden />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[0.85rem] font-semibold">{name}</b>
              <span className="block truncate text-[0.82rem] text-muted">{sub}</span>
            </span>
            {k === sel && <Check size={15} className="t-in text-accent" />}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[0.82rem] text-muted-2">{t.more}</p>
      <div className="mt-5 flex items-center justify-between text-[0.82rem] text-muted"><span>{t.runs}</span><span className="tabular-nums">{t.runsCount}</span></div>
      <div className="mt-2 flex h-2 gap-0.5 overflow-hidden rounded-full">
        {share.map((s, k) => (
          <span key={k} className="bar-grow h-full rounded-full" style={{ width: `${s}%`, background: colors[k], ["--d" as string]: `${k * 0.1}s` }} />
        ))}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.86rem] text-muted">
        {t.levels.map(([name], k) => (
          <span key={name} className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full" style={{ background: colors[k] }} />{name} {share[k]} %</span>
        ))}
      </div>
    </div>
  );
}

/* Kostenkontrolle: Betrag zählt hoch, Balken wachsen, immer wieder */
function SpendCard({ t, depts, locale }: { t: F["spend"]; depts: Depts; locale: string }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [run, setRun] = useState(0);
  useLoop(active && !reduced, async (sleep) => {
    for (;;) {
      setRun((r) => r + 1);
      await sleep(5000);
    }
  });
  const counted = useCountUp(19_850, run);
  const total = reduced ? 19_850 : counted;
  const rows: [keyof Depts, number][] = [["sales", 6_400], ["marketing", 4_250], ["finance", 2_850], ["service", 2_300], ["operations", 1_550]];
  const nf = new Intl.NumberFormat(locale === "de" ? "de-DE" : "en-GB");
  const [paused, setPaused] = useState(true);
  return (
    <div ref={ref}>
      <div className="flex items-baseline gap-2">
        <span className="text-[2.4rem] font-semibold tracking-[-0.04em] tabular-nums">{nf.format(total)}</span>
        <span className="text-[0.85rem] text-muted">{t.of}</span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-3">
        <span key={run} className="bar-grow block h-full rounded-full bg-accent-fill" style={{ width: "66%" }} />
      </div>
      <ul className="mt-5 space-y-2.5">
        {rows.map(([id, v], k) => (
          <li key={id} className="grid grid-cols-[2rem_1fr_auto] items-center gap-3 text-[0.86rem]">
            <AgentFigure dept={id} size={32} />
            <span>
              <span className="block">{depts[id].name}</span>
              <span className="mt-1 block h-1 overflow-hidden rounded-full bg-surface-3">
                <span key={run} className="bar-grow block h-full rounded-full" style={{ width: `${(v / 6_400) * 100}%`, background: "var(--accent)", ["--d" as string]: `${0.15 + k * 0.08}s` }} />
              </span>
            </span>
            <span className="tabular-nums text-muted">{nf.format(v)}</span>
          </li>
        ))}
      </ul>
      <button type="button" onClick={() => setPaused((p) => !p)} className="mt-5 flex w-full items-center justify-between rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-[0.82rem]" aria-pressed={paused}>
        {t.pause}
        <span className={`relative h-5 w-9 rounded-full transition-colors ${paused ? "bg-accent-fill" : "bg-surface-3"}`}>
          <span className={`absolute top-0.5 h-4 w-4 left-0.5 rounded-full bg-white transition-transform ${paused ? "translate-x-4" : ""}`} />
        </span>
      </button>
    </div>
  );
}

/* Jobs in Ihren Worten: Job-Karte, deren Zeilen sich füllen */
function SkillsCard({ t }: { t: F["skills"] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [lauf, setN] = useState(0);
  const n = reduced ? 3 : lauf;
  useLoop(active && !reduced, async (sleep) => {
    for (;;) {
      setN(0);
      await sleep(700);
      for (let k = 1; k <= 3; k++) {
        setN(k);
        await sleep(900);
      }
      await sleep(2200);
    }
  });
  return (
    <div ref={ref} className="panel-2 p-5">
      <span className="flex items-center gap-3 text-[13.5px] text-muted"><AgentFigure dept="sales" size={44} tut={n < 3 ? "schreiben" : "ruhe"} />{t.tag}</span>
      <b className="mt-4 block text-[17px] font-semibold">{t.name}</b>
      <ul className="mt-4 divide-y divide-line border-t border-line">
        {t.rows.map(([k, v], j) => (
          <li key={k} className={`grid grid-cols-[3.4rem_1fr] gap-3 py-3 text-[14.5px] transition-opacity duration-300 ${j < n ? "" : "opacity-30"}`}>
            <span className="text-muted-2">{k}</span>
            <span>{v}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Tagesbriefing: die Zeilen des Morgens erscheinen nacheinander */
function BriefingCard({ t }: { t: F["briefing"] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [lauf, setN] = useState(0);
  const n = reduced ? t.rows.length : lauf;
  useLoop(active && !reduced, async (sleep) => {
    for (;;) {
      setN(0);
      await sleep(600);
      for (let k = 1; k <= t.rows.length; k++) {
        setN(k);
        await sleep(620);
      }
      await sleep(2600);
    }
  });
  const icons = [ShieldCheck, CircleCheck, Mail, FileText];
  return (
    <div ref={ref} className="panel-2 p-4">
      <div className="flex items-center justify-between text-[0.82rem] text-muted">
        <span className="inline-flex items-center gap-1.5"><Mail size={12} /> {t.from}</span>
        <span className="tabular-nums">{t.time}</span>
      </div>
      <b className="mt-2 block text-[1.05rem] font-semibold">{t.hello}</b>
      <ul className="mt-3 space-y-1.5">
        {t.rows.map(([label, value], k) => {
          const I = icons[k % icons.length];
          const on = k < n;
          return (
            <li key={label} className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-[0.86rem] transition-colors duration-300 ${on ? "border-line-2 bg-surface-3" : "border-line opacity-40"}`}>
              <I size={14} className={on ? "text-accent" : "text-muted-2"} />
              <span className="flex-1">{label}</span>
              <span className="tabular-nums font-semibold text-fg/80">{value}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* Rechte pro App: eine Zeile nach der anderen bekommt ihren Personenkreis */
function PrivateCard({ t }: { t: F["private"] }) {
  const [ref, active] = useActive<HTMLUListElement>();
  const reduced = useReducedMotion();
  const [lauf, setN] = useState(1);
  const n = reduced ? 5 : lauf;
  const [busy, setBusy] = useState(false);
  useLoop(active && !reduced, async (sleep) => {
    for (;;) {
      setN(1);
      await sleep(600);
      for (let k = 1; k < 5; k++) {
        setBusy(true);
        await sleep(900);
        setBusy(false);
        setN(k + 1);
        await sleep(500);
      }
      await sleep(2200);
    }
  });
  return (
    <ul ref={ref} className="space-y-1.5">
      {t.rows.map(([id, sub, label, kind], k) => {
        const on = k < n;
        const connecting = busy && k === n;
        return (
          <li key={id} className={`flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-3 py-2.5 transition-opacity duration-300 ${on || connecting ? "opacity-100" : "opacity-45"}`}>
            <ToolLogo id={id} size={16} />
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[0.82rem] font-semibold">{tool(id).name}</b>
              <span className="block truncate text-[0.82rem] text-muted">{sub}</span>
            </span>
            {connecting && <span className="inline-flex items-center gap-1.5 text-[0.82rem] text-muted"><span className="spinner" />{t.connecting}</span>}
            {on && (
              <span className={`t-in inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.86rem] font-semibold ${kind === "lock" ? "bg-accent-soft text-accent" : "bg-surface-3 text-fg/75"}`}>
                {kind === "lock" ? <Lock size={11} /> : <UsersIcon size={11} />}
                {label}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/* KI von Solvomind: Claude über AWS nur in der EU, Speicherung beim Modell „none“, Verbrauch vom Guthaben.
   Quelle: solveOS SOLVEOS.md (Entscheidungen „Claude und DSGVO“, „Preis“, 17.12.2026), KOSTEN.md („So wird abgerechnet“) */
function ProvidersCard({ t }: { t: F["providers"] }) {
  const [ref, active] = useActive<HTMLDivElement>();
  const reduced = useReducedMotion();
  const [sel, setSel] = useState(0);
  useLoop(active && !reduced, async (sleep) => {
    for (let k = 0; ; k++) {
      setSel(k % 3);
      await sleep(1800);
    }
  });
  const icons = [<ToolLogo key="c" id="claude" size={16} />, <Lock key="l" size={16} className="text-accent" />, <Wallet key="w" size={16} className="text-accent" />];
  return (
    <div ref={ref}>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[0.85rem] font-medium text-accent">
        <ShieldCheck size={11} />
        {t.badge}
      </span>
      <ul className="mt-3 space-y-1.5">
        {t.rows.map(([name, sub], k) => (
          <li key={name} className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-300 ${k === sel ? "border-line-2 bg-surface-3" : "border-line bg-surface-2"}`}>
            {icons[k]}
            <span className="min-w-0 flex-1">
              <b className="block truncate text-[0.85rem] font-semibold">{name}</b>
              <span className="block truncate text-[0.82rem] text-muted">{sub}</span>
            </span>
            {k === sel && <Check size={15} className="t-in text-accent" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Links die Liste, rechts immer nur eine Demo. Alle Texte stehen im HTML, ausgeblendete Demos laufen nicht. */
export default function Features({ t, depts, locale, jobs }: { t: F; depts: Depts; locale: string; jobs: string[] }) {
  const [sel, setSel] = useState(0);
  const items = [
    { ...pickText(t.answers), demo: <AnswersCard t={t.answers} /> },
    { ...pickText(t.agents), demo: <AgentsCard t={t.agents} depts={depts} jobs={jobs} /> },
    { ...pickText(t.skills), demo: <SkillsCard t={t.skills} /> },
    { ...pickText(t.briefing), demo: <BriefingCard t={t.briefing} /> },
    { ...pickText(t.spend), demo: <SpendCard t={t.spend} depts={depts} locale={locale} /> },
    { ...pickText(t.models), demo: <ModelsCard t={t.models} /> },
    { ...pickText(t.private), demo: <PrivateCard t={t.private} /> },
    { ...pickText(t.providers), demo: <ProvidersCard t={t.providers} /> },
  ];
  return (
    <section id="plattform" className="sec">
      <div className="wrap">
        <SectionHead title={t.title} />
        <div className="head-gap grid gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-14">
          <div className="scroll-x -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:block lg:overflow-visible lg:px-0">
            {items.map((x, k) => (
              <button
                key={x.title}
                type="button"
                onClick={() => setSel(k)}
                aria-pressed={k === sel}
                className={`h-11 flex-none whitespace-nowrap rounded-full border px-4 text-[14.5px] transition-colors lg:block lg:h-auto lg:w-full lg:whitespace-normal lg:rounded-none lg:border-0 lg:border-b lg:border-line lg:px-0 lg:py-[15px] lg:text-left lg:text-[16.5px] ${k === sel ? "border-line-2 bg-surface-3 font-medium text-fg lg:bg-transparent" : "border-line text-muted hover:text-fg"}`}
              >
                {x.title.replace(/\.$/, "")}
              </button>
            ))}
          </div>
          <div className="panel min-h-[610px] p-6 md:p-9">
            {items.map((x, k) => (
              <div key={x.title} hidden={k !== sel}>
                <h3 className="text-[24px] font-semibold tracking-[-0.025em]">{x.title}</h3>
                <p className="mt-2.5 max-w-[600px] text-[16px] leading-[1.6] text-muted">{x.text}</p>
                <div className="mt-8 max-w-[640px]">{x.demo}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const pickText = ({ title, text }: { title: string; text: string }) => ({ title, text });
