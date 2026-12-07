"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { IBM_Plex_Sans } from "next/font/google";
import {
  ArrowRight, ArrowUp, Bell, BookOpen, Check, ChevronDown, Cpu, Gauge, GraduationCap, History, ListChecks,
  MessageSquare, Mic, Paperclip, Plug, RefreshCw, Search, Settings, Settings2, ShieldCheck, SquarePen, Sunrise, Users, Wrench, X,
} from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { DEPARTMENTS } from "@/lib/departments";
import { fmt, type Dict } from "@/lib/i18n";
import { useActive, useLoop, useReducedMotion } from "@/lib/motion";
import { PRODUCT } from "@/lib/site";
import PixelAvatar from "./PixelAvatar";
import { SectionHead, ToolLogo } from "./ui";

/*
 * Ohne / Mit Solvo OS (Alis Wünsche 07.12.2026: Idee nach skilltreeos.ai „The hard way“; premium wie der Rest
 * der Seite; ohne = eine Maus öffnet und klickt viele Fenster; mit = Solvo OS so, wie es wirklich aussieht).
 *
 * „Mit“ ist eine Nachbildung der echten Startseite von Solvo OS in der dunklen Ansicht. Quellen im Repo solveOS:
 * frontend/src/app/globals.css (.dark: Farben), DESIGN.md (IBM Plex Sans, Rundungen), app-shell.tsx (Kopfzeile, Dock),
 * orchestrator-home.tsx (Team links, Chat Mitte, Tagesbriefing rechts, Knöpfe oben), lib/greeting.ts (Begrüßung),
 * activity-feed.tsx („Wartet auf dich“, „Zuletzt erledigt“), agent-chat.tsx (Nachrichten, Freigabe-Karte, Stempel),
 * briefing-card.tsx (Tagesbriefing). Schrift selbst gehostet über next/font, keine Anfrage an Google.
 *
 * Die Bühne hat feste Maße (Desktop 1136×620, Handy 400×640) und wird per scale() eingepasst,
 * Positionen sind daher Pixel der Bühne. Der Mauszeiger misst sein Ziel am echten Element.
 */
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600", "700"], display: "swap" });

const DIM = { d: { w: 1136, h: 620 }, m: { w: 400, h: 640 } } as const;

type Box = readonly [x: number, y: number, w: number, h: number];
type Kind = "ai" | "mail" | "sheet" | "crm" | "chat";
const WINS: { id: string; url: string; kind: Kind; d: Box; m: Box }[] = [
  { id: "openai", url: "chatgpt.com", kind: "ai", d: [60, 70, 400, 236], m: [14, 56, 300, 186] },
  { id: "gmail", url: "mail.google.com", kind: "mail", d: [520, 52, 430, 266], m: [86, 118, 300, 196] },
  { id: "googlesheets", url: "docs.google.com", kind: "sheet", d: [700, 250, 410, 250], m: [14, 236, 296, 180] },
  { id: "claude", url: "claude.ai", kind: "ai", d: [210, 252, 400, 236], m: [90, 290, 296, 186] },
  { id: "hubspot", url: "app.hubspot.com", kind: "crm", d: [560, 300, 380, 222], m: [14, 378, 290, 176] },
  { id: "gemini", url: "gemini.google.com", kind: "ai", d: [360, 128, 400, 236], m: [60, 168, 300, 186] },
  { id: "slack", url: "app.slack.com", kind: "chat", d: [840, 92, 276, 210], m: [120, 398, 266, 160] },
];
const WIN = Object.fromEntries(WINS.map((w) => [w.id, w]));
const DOCK = ["openai", "claude", "gemini", "gmail", "googlesheets", "hubspot", "slack", "datev", "notion"];
const BADGE: Record<string, number> = { gmail: 12, slack: 5 };
// Was die Maus nacheinander tut: Fenster aus dem Dock öffnen oder ein offenes nach vorn holen
const SEQ: { open?: string; focus?: string }[] = [
  { open: "openai" },
  { open: "gmail" },
  { open: "googlesheets" },
  { open: "claude" },
  { focus: "gmail" },
  { open: "hubspot" },
  { open: "gemini" },
  { open: "slack" },
  { focus: "googlesheets" },
];
const AI_COUNT = WINS.filter((w) => w.kind === "ai").length;

// Solvo OS: Dock-Symbole wie in app-shell.tsx (Chat, Agenten, Jobs, Wissen, Apps, Protokoll, Kosten, Einstellungen)
const SO_DOCK = [MessageSquare, Users, ListChecks, BookOpen, Plug, History, Gauge, Settings];
const ZENTRALE = 8;
const idx = (id: string) => DEPARTMENTS.findIndex((d) => d.id === id);
const ANSWER_LINES = 4; // Einleitung, zwei Punkte, Schluss; danach die Freigabe-Karte

export default function Compare({ t, depts, how }: { t: Dict["compare"]; depts: Dict["depts"]; how: Dict["how"] }) {
  const [screenRef, active] = useActive<HTMLDivElement>();
  const stageRef = useRef<HTMLDivElement>(null);
  const els = useRef<Record<string, HTMLElement | null>>({});
  const reduced = useReducedMotion();
  const [mobile, setMobile] = useState(false);
  const [scale, setScale] = useState(0);
  const [on, setOn] = useState(false);
  const [auto, setAuto] = useState(true);
  const [stack, setStack] = useState<string[]>([]); // offene Fenster, das letzte liegt vorn
  const [typed, setTyped] = useState<Record<string, string>>({});
  const [typing, setTyping] = useState<string | null>(null);
  const [count, setCount] = useState(0); // wie oft die Firma schon erklärt wurde
  const [cur, setCur] = useState({ x: 0, y: 0, show: false });
  const [clicks, setClicks] = useState(0);
  // Solvo OS: 0 Startseite, 1 Frage wird getippt, 2 abgeschickt, 3 Antwort, 4 freigegeben
  const [phase, setPhase] = useState(0);
  const [ask, setAsk] = useState("");
  const [lines, setLines] = useState(0);
  const [date, setDate] = useState({ short: "", long: "" });
  const msgsRef = useRef<HTMLDivElement>(null);
  const msgsInRef = useRef<HTMLDivElement>(null);
  const [shift, setShift] = useState(0);

  const dim = mobile ? DIM.m : DIM.d;

  // Gespräch rollt wie im echten Chat mit, damit die Freigabe-Knöpfe sichtbar bleiben
  useEffect(() => {
    const box = msgsRef.current;
    const inner = msgsInRef.current;
    if (!box || !inner) return;
    setShift(phase < 2 ? 0 : Math.max(0, inner.offsetHeight - box.clientHeight));
  }, [phase, lines]);
  const s = t.so;
  const locale = s.locale;

  // Bühne in die Breite einpassen
  useEffect(() => {
    const box = screenRef.current;
    if (!box) return;
    const mq = window.matchMedia("(max-width: 639px)");
    const fit = () => {
      setMobile(mq.matches);
      setScale(box.clientWidth / (mq.matches ? DIM.m.w : DIM.d.w));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(box);
    mq.addEventListener("change", fit);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", fit);
    };
  }, [screenRef]);

  // Tagesbriefing mit dem heutigen Datum (erst im Browser, damit Server und Browser gleich rendern)
  useEffect(() => {
    const d = new Date();
    const short = new Intl.DateTimeFormat(locale, { weekday: "short", day: "2-digit", month: "2-digit" }).format(d);
    const long = new Intl.DateTimeFormat(locale, { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" }).format(d);
    setDate({ short: `${short}, 07:30`, long });
  }, [locale]);

  const reg = (key: string) => (el: HTMLElement | null) => {
    els.current[key] = el;
  };
  // Mauszeiger auf ein Element setzen (fx/fy: Stelle im Element)
  const go = (key: string, fx = 0.5, fy = 0.55) => {
    const el = els.current[key];
    const st = stageRef.current;
    if (!el || !st) return;
    const r = el.getBoundingClientRect();
    const b = st.getBoundingClientRect();
    const k = b.width / dim.w;
    setCur({ x: (r.left - b.left + r.width * fx) / k, y: (r.top - b.top + r.height * fy) / k, show: true });
  };
  const click = () => setClicks((c) => c + 1);

  /*
   * Ohne: die Maus öffnet ein Fenster nach dem anderen und tippt in jede KI dieselbe Erklärung.
   * Mit: Solvo OS begrüßt, die Maus fragt die Zentrale, die Antwort kennt alle Abteilungen,
   * und eine Freigabe wird mit einem Klick erteilt.
   * Automatisch im Wechsel; nach einem Klick auf den Schalter bleibt der gewählte Zustand stehen.
   */
  useLoop(
    active && !reduced && scale > 0,
    async (sleep) => {
      if (on) {
        setCur((c) => ({ ...c, show: false }));
        setPhase(0);
        setAsk("");
        setLines(0);
        await sleep(800);
        setStack([]);
        setTyped({});
        setTyping(null);
        setCount(0);
        await sleep(2600);
        setCur({ x: dim.w * 0.5, y: dim.h * 1.02, show: false });
        await sleep(60);
        go("ask", 0.28, 0.32);
        await sleep(650);
        click();
        setPhase(1);
        for (let c = 1; c <= s.question.length; c++) {
          setAsk(s.question.slice(0, c));
          await sleep(24 + Math.random() * 16);
        }
        await sleep(300);
        go("send");
        await sleep(560);
        click();
        setPhase(2);
        await sleep(1500);
        setPhase(3);
        for (let k = 1; k <= ANSWER_LINES + 1; k++) {
          setLines(k);
          await sleep(420);
        }
        await sleep(900);
        go("approve");
        await sleep(700);
        click();
        setPhase(4);
        await sleep(1300);
        setCur((c) => ({ ...c, show: false }));
        await sleep(3000);
        if (auto) setOn(false);
        return;
      }
      setStack([]);
      setTyped({});
      setTyping(null);
      setCount(0);
      setCur({ x: dim.w * 0.5, y: dim.h * 0.62, show: false });
      await sleep(auto ? 900 : 300);
      setCur((c) => ({ ...c, show: true }));
      let n = 0;
      for (const step of SEQ) {
        const id = (step.open ?? step.focus)!;
        go(step.open ? `dock:${id}` : `bar:${id}`, 0.5, step.open ? 0.5 : 0.6);
        await sleep(560);
        click();
        await sleep(140);
        setStack((st) => [...st.filter((x) => x !== id), id]);
        if (step.focus) {
          await sleep(700);
          continue;
        }
        await sleep(440);
        if (WIN[id].kind === "ai") {
          go(`in:${id}`, 0.3, 0.5);
          await sleep(520);
          click();
          setTyping(id);
          for (let c = 1; c <= t.context.length; c++) {
            setTyped((m) => ({ ...m, [id]: t.context.slice(0, c) }));
            await sleep(20 + Math.random() * 16);
          }
          setTyping(null);
          setCount(++n);
          await sleep(420);
        } else {
          go(`body:${id}`, 0.55, 0.45);
          await sleep(620);
          click();
          await sleep(300);
        }
      }
      await sleep(1600);
      if (auto) setOn(true);
    },
    [on, auto, mobile],
  );

  const pick = (v: boolean) => {
    setAuto(false);
    setOn(v);
  };

  // Ohne Bewegung: alles schon fertig, ohne Mauszeiger
  const open = reduced ? (on ? [] : WINS.map((w) => w.id)) : stack;
  const shownCount = reduced ? AI_COUNT : count;
  const front = open[open.length - 1];
  const work = (dept: string) => how.workRows.find((r) => r.dept === dept)!;
  const waiting = phase < 4;
  const busy = (id: string) => id === "marketing" || id === "insights";
  const chat = phase >= 2;

  return (
    <section id="vergleich" className="sec">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} />

        <div className="rv mt-10 flex justify-center">
          <div className="cmp-toggle" data-on={on ? "1" : "0"} role="group">
            <span className="cmp-toggle-thumb" aria-hidden />
            {[false, true].map((v) => (
              <button key={String(v)} type="button" onClick={() => pick(v)} aria-pressed={on === v}>
                {v ? t.on : t.off}
              </button>
            ))}
          </div>
        </div>

        <div data-on={on ? "1" : "0"} className="cmp-device rv mt-7" aria-hidden>
          <div ref={screenRef} className="cmp-screen">
            <div
              ref={stageRef}
              className="cmp-stage"
              style={{ width: dim.w, height: dim.h, transform: `scale(${scale})`, visibility: scale ? "visible" : "hidden" }}
            >
              {/* ---------- Ohne: Fenster über Fenster ---------- */}
              <div className="cmp-chips">
                <span className={`cmp-chip ${open.length ? "show" : ""}`}>{fmt(t.open, { n: open.length })}</span>
                <span key={shownCount} className={`cmp-chip warn ${shownCount ? "show" : ""}`}>
                  {fmt(t.explained, { n: shownCount })}
                </span>
              </div>

              {WINS.filter((w) => open.includes(w.id)).map((w) => {
                const [x, y, wd, ht] = mobile ? w.m : w.d;
                const text = reduced ? t.context : typed[w.id] ?? "";
                return (
                  <div
                    key={w.id}
                    className={`cmp-w ${w.id === front ? "front" : ""}`}
                    style={{ left: x, top: y, width: wd, height: ht, zIndex: 10 + open.indexOf(w.id) }}
                  >
                    <div ref={reg(`bar:${w.id}`)} className="cmp-w-bar">
                      <span className="cmp-lights"><i /><i /><i /></span>
                      <span className="cmp-w-url"><ToolLogo id={w.id} size={11} /> {w.url}</span>
                    </div>
                    <div ref={reg(`body:${w.id}`)} className="cmp-w-body">
                      {w.kind === "ai" && (
                        <div className="cmp-ai">
                          <ToolLogo id={w.id} size={mobile ? 18 : 22} />
                          <b>{t.greet}</b>
                          <div ref={reg(`in:${w.id}`)} className={`cmp-ai-input ${text ? "filled" : ""}`}>
                            <span>
                              {text}
                              {typing === w.id && <span className="caret" />}
                            </span>
                            <span className="cmp-send"><ArrowUp size={13} strokeWidth={2.4} /></span>
                          </div>
                        </div>
                      )}
                      {w.kind === "mail" && <MailBody />}
                      {w.kind === "sheet" && <SheetBody />}
                      {w.kind === "crm" && <CrmBody />}
                      {w.kind === "chat" && <ChatBody />}
                    </div>
                  </div>
                );
              })}

              <div className="cmp-dock">
                {DOCK.map((id) => (
                  <span key={id} ref={reg(`dock:${id}`)} className={`cmp-dock-i ${open.includes(id) ? "open" : ""}`}>
                    <ToolLogo id={id} size={mobile ? 17 : 22} />
                    {BADGE[id] && open.includes(id) && <b className="cmp-dock-badge">{BADGE[id]}</b>}
                  </span>
                ))}
              </div>

              {/* ---------- Mit: Solvo OS, wie es wirklich aussieht ---------- */}
              <div className={`cmp-so ${plex.className}`}>
                <header className="so-top">
                  <span className="so-logo">
                    <LogoMark className="h-[24px] w-auto" />
                    <b>{PRODUCT}</b>
                  </span>
                  <nav className="so-dock">
                    {SO_DOCK.map((Icon, i) => (
                      <span key={i} className={i === 0 ? "on" : ""}><Icon size={18} strokeWidth={1.9} /></span>
                    ))}
                  </nav>
                  <span className="so-right">
                    <span className="so-search"><Search size={14} /><span>{s.search}</span><kbd>⌘K</kbd></span>
                    <Bell size={17} className="so-bell" />
                    <span className="so-me">
                      <i>{s.user.slice(0, 1)}</i>
                      <span><b>{s.user}</b><small>{s.role}</small></span>
                    </span>
                  </span>
                </header>

                <div className="so-actions">
                  <span className="so-btn primary"><SquarePen size={14} />{s.newChat}</span>
                  <span className="so-btn"><History size={14} />{s.history}</span>
                  <span className="so-btn"><GraduationCap size={14} />{s.addKnowledge}</span>
                </div>

                <div className="so-body">
                  <aside className="so-team">
                    <p className="so-colhead"><b>{s.team}</b><span>{s.allAgents}</span></p>
                    <ul>
                      {DEPARTMENTS.map((d, i) => (
                        <li key={d.id}>
                          <PixelAvatar i={i} size={26} glow={false} state={busy(d.id) ? "working" : "idle"} />
                          <span className="truncate">{depts[d.id].name}</span>
                          {d.id === "finance" && waiting && <b className="so-wait">1</b>}
                        </li>
                      ))}
                    </ul>
                  </aside>

                  <div className="so-center">
                    {/* Startseite: Begrüßung, Eingabe, was wartet und was erledigt ist */}
                    <div className={`so-home ${chat ? "gone" : ""}`}>
                      <PixelAvatar i={ZENTRALE} size={mobile ? 36 : 44} glow={false} />
                      <p className="so-hello">{s.hello}</p>
                      <p className="so-lines">{s.lines}</p>
                      <div ref={reg("ask")} className={`so-input ${phase === 1 ? "focus" : ""}`}>
                        <span className={`so-input-text ${ask ? "" : "ph"}`}>
                          {ask || s.question}
                          {phase === 1 && <span className="caret" />}
                        </span>
                        <span className="so-input-bar">
                          <span className="so-model"><Cpu size={13} />{s.model}<ChevronDown size={13} /></span>
                          <Mic size={15} />
                          <Paperclip size={15} />
                          <span ref={reg("send")} className={`so-send ${ask ? "ready" : ""}`}><ArrowUp size={15} strokeWidth={2.2} /></span>
                        </span>
                      </div>
                      <p className="so-h warn">{s.waitingHead}</p>
                      <ul className="so-feed waiting">
                        <FeedRow i={idx("finance")} title={work("finance").job} meta={`${depts.finance.agent} · ${s.schedule} · ${s.waitDetail} · 07:00`} action={s.check} />
                      </ul>
                      <p className="so-h">{s.recentHead}</p>
                      <ul className="so-feed">
                        <FeedRow i={idx("sales")} title={work("sales").job} meta={`${depts.sales.agent} · ${s.schedule} · 06:30`} action={s.view} done />
                        <FeedRow i={idx("service")} title={work("service").job} meta={`${depts.service.agent} · ${s.trigger} · 06:10`} action={s.view} done />
                      </ul>
                    </div>

                    {/* Gespräch mit der Zentrale */}
                    <div className={`so-chat ${chat ? "on" : ""}`}>
                      <div ref={msgsRef} className="so-msgs">
                        <div ref={msgsInRef} className="so-msgs-in" style={{ transform: `translateY(${-shift}px)` }}>
                        <p className="so-bubble">{s.question}</p>
                        {phase === 2 && (
                          <p className="so-working">
                            <PixelAvatar i={ZENTRALE} size={22} glow={false} state="working" />
                            <span className="shimmer">{s.working}</span>
                          </p>
                        )}
                        {phase >= 3 && (
                          <div className="so-answer">
                            {lines >= 1 && <p className="t-in">{s.answerIntro}</p>}
                            {lines >= 2 && (
                              <ul>
                                {(["sales", "service"] as const).map((d, k) =>
                                  lines >= 2 + k ? (
                                    <li key={d} className="t-in"><b>{depts[d].name}:</b> {work(d).result}</li>
                                  ) : null,
                                )}
                              </ul>
                            )}
                            {lines >= 4 && <p className="t-in">{s.answerOutro}</p>}
                            {lines >= 5 && phase === 3 && (
                              <div className="so-approval t-in">
                                <div className="so-ap-head">
                                  <ShieldCheck size={18} className="so-ap-icon" />
                                  <span className="min-w-0 flex-1">
                                    <b>{s.approvalTitle}</b>
                                    <small>{s.approvalText}</small>
                                  </span>
                                  <span className="so-ap-badge">{s.approvalBadge}</span>
                                </div>
                                <div className="so-ap-body">
                                  <p className="so-ap-action"><Wrench size={14} /><b>{s.action}</b><code>Gmail</code></p>
                                  <dl>
                                    {s.args.map(([k, v]) => (
                                      <Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>
                                    ))}
                                  </dl>
                                </div>
                                <div className="so-ap-foot">
                                  <span className="so-btn sm"><X size={14} />{s.reject}</span>
                                  <span ref={reg("approve")} className="so-btn sm primary"><Check size={14} />{s.approve}</span>
                                </div>
                              </div>
                            )}
                            {phase === 4 && (
                              <span className="so-stamp"><Check size={14} strokeWidth={2.5} />{s.approved}</span>
                            )}
                          </div>
                        )}
                        </div>
                      </div>
                      <div className="so-input compact">
                        <span className="so-input-text ph">{s.chatPlaceholder}</span>
                        <span className="so-send"><ArrowUp size={15} strokeWidth={2.2} /></span>
                      </div>
                    </div>
                  </div>

                  <aside className="so-brief">
                    <p className="so-colhead">
                      <b><Sunrise size={15} />{s.briefing}</b>
                      <span className="flex gap-2"><RefreshCw size={13} /><Settings2 size={13} /></span>
                    </p>
                    <p className="so-date">{date.short}</p>
                    <p className="so-brief-title">{date.long && `${s.briefing} – ${date.long}`}</p>
                    <p>{s.briefText}</p>
                    <p className="so-brief-h">{s.important}</p>
                    <ul>
                      {s.briefItems.map((x) => <li key={x}>{x}</li>)}
                    </ul>
                    <p className="so-brief-btns">
                      <span>{s.readAll}</span>
                      <span><MessageSquare size={13} />{s.followUp}</span>
                    </p>
                  </aside>
                </div>
              </div>

              {/* Mauszeiger mit Klick-Welle */}
              <span className={`cmp-cursor ${cur.show && !reduced ? "show" : ""}`} style={{ left: cur.x, top: cur.y }}>
                {clicks > 0 && <span key={clicks} className="cmp-ripple" />}
                <svg viewBox="0 0 24 24">
                  <path d="M4 2.5 19.5 11l-6.6 1.6L9.6 19z" fill="#fff" stroke="#0e1013" strokeWidth="1.4" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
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

/* Zeile in „Wartet auf dich“ / „Zuletzt erledigt“ wie in activity-feed.tsx */
function FeedRow({ i, title, meta, action, done = false }: { i: number; title: string; meta: string; action: string; done?: boolean }) {
  return (
    <li>
      <span className="relative flex-none">
        <PixelAvatar i={i} size={28} glow={false} />
        {done && <span className="so-done"><Check size={9} strokeWidth={3.4} /></span>}
      </span>
      <span className="min-w-0 flex-1">
        <b>{title}</b>
        <small>{meta}</small>
      </span>
      <span className="so-feed-act">{action}<ArrowRight size={13} /></span>
    </li>
  );
}

/* Fensterinhalte als ruhige Skizzen: Postfach, Tabelle, CRM-Pipeline, Team-Chat */
const Sk = ({ w, c = "" }: { w: string; c?: string }) => <i className={`cmp-sk ${c}`} style={{ width: w }} />;

function MailBody() {
  return (
    <div className="cmp-mail">
      <div className="cmp-mail-side">
        <span className="in"><Sk w="55%" c="hi" /><b>12</b></span>
        <Sk w="70%" /><Sk w="55%" /><Sk w="64%" />
      </div>
      <ul className="cmp-mail-list">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <li key={i} className={i < 3 ? "unread" : ""}>
            <i className="dot" />
            <span className="flex min-w-0 flex-1 flex-col gap-[5px]">
              <Sk w={`${34 + ((i * 17) % 30)}%`} c={i < 3 ? "hi" : ""} />
              <Sk w={`${60 + ((i * 13) % 32)}%`} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SheetBody() {
  return (
    <div className="cmp-sheet">
      {Array.from({ length: 6 * 8 }, (_, i) => {
        const row = Math.floor(i / 6);
        const col = i % 6;
        const cls = [row === 0 && "h", col === 0 && "n", row > 0 && col > 0 && (i * 7) % 5 && "v", i === 21 && "sel"].filter(Boolean).join(" ");
        return <i key={i} className={cls} />;
      })}
    </div>
  );
}

function CrmBody() {
  return (
    <div className="cmp-crm">
      {[3, 2, 2].map((n, c) => (
        <div key={c}>
          <Sk w="58%" c="hi" />
          {Array.from({ length: n }, (_, k) => (
            <span key={k} className="card"><Sk w="80%" /><Sk w="50%" /></span>
          ))}
        </div>
      ))}
    </div>
  );
}

function ChatBody() {
  return (
    <div className="cmp-chat">
      <div className="side">
        <Sk w="70%" c="hi" />
        <Sk w="56%" />
        <span className="flex items-center justify-between gap-2"><Sk w="50%" c="hi" /><b>5</b></span>
        <Sk w="62%" />
      </div>
      <div className="msgs">
        {[0, 1, 2].map((i) => (
          <span key={i} className="flex gap-2">
            <i className="av" />
            <span className="flex flex-1 flex-col gap-[5px] pt-[2px]"><Sk w="36%" c="hi" /><Sk w={`${62 + i * 12}%`} /></span>
          </span>
        ))}
      </div>
    </div>
  );
}
