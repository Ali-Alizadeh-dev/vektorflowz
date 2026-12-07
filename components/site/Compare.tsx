"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp, Brain, Check, User, X } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { DEPARTMENTS } from "@/lib/departments";
import { fmt, type Dict } from "@/lib/i18n";
import { useActive, useLoop, useReducedMotion } from "@/lib/motion";
import { PRODUCT } from "@/lib/site";
import PixelAvatar from "./PixelAvatar";
import { SectionHead, ToolLogo } from "./ui";

/*
 * Ohne / Mit Solvo OS (Alis Wünsche 07.12.2026: Idee nach skilltreeos.ai „The hard way“,
 * danach „premium wie der Rest der Seite“: ohne = eine Maus öffnet und klickt viele Fenster,
 * mit = das Solvo-OS-Dashboard, alles übersichtlich).
 *
 * Das Dashboard folgt der echten Startseite von Solvo OS (solveOS/frontend: app-shell.tsx für die
 * Navigation, orchestrator-home.tsx: Team links, Chat in der Mitte, Tagesbriefing rechts).
 * Die Bühne hat feste Maße (Desktop 1136×620, Handy 400×640) und wird per scale() eingepasst,
 * Positionen sind daher Pixel der Bühne. Der Mauszeiger misst sein Ziel am echten Element.
 */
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
const FIN = DEPARTMENTS.findIndex((d) => d.id === "finance");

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
  const [approved, setApproved] = useState(false);
  const [done, setDone] = useState(0); // erledigte Jobs unter „Läuft gerade“

  const dim = mobile ? DIM.m : DIM.d;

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

  const reg = (key: string) => (el: HTMLElement | null) => {
    els.current[key] = el;
  };
  // Mauszeiger auf ein Element setzen (fx/fy: Stelle im Element)
  const go = (key: string, fx = 0.5, fy = 0.55) => {
    const el = els.current[key];
    const st = stageRef.current;
    if (!el || !st) return;
    const r = el.getBoundingClientRect();
    const s = st.getBoundingClientRect();
    const k = s.width / dim.w;
    setCur({ x: (r.left - s.left + r.width * fx) / k, y: (r.top - s.top + r.height * fy) / k, show: true });
  };
  const click = () => setClicks((c) => c + 1);

  /*
   * Ohne: die Maus öffnet ein Fenster nach dem anderen und tippt in jede KI dieselbe Erklärung.
   * Mit: die Fenster verschwinden, das Dashboard zeigt Team, Jobs und Briefing, die Maus gibt frei.
   * Automatisch im Wechsel; nach einem Klick auf den Schalter bleibt der gewählte Zustand stehen.
   */
  useLoop(
    active && !reduced && scale > 0,
    async (sleep) => {
      if (on) {
        setCur((c) => ({ ...c, show: false }));
        setApproved(false);
        setDone(0);
        await sleep(800);
        setStack([]);
        setTyped({});
        setCount(0);
        await sleep(1100);
        setDone(1);
        await sleep(500);
        setCur({ x: dim.w * 0.62, y: dim.h * 0.98, show: false });
        await sleep(60);
        go("approve");
        await sleep(700);
        click();
        setApproved(true);
        await sleep(1400);
        setDone(2);
        await sleep(800);
        setCur((c) => ({ ...c, show: false }));
        await sleep(2600);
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
      for (const s of SEQ) {
        const id = (s.open ?? s.focus)!;
        go(s.open ? `dock:${id}` : `bar:${id}`, 0.5, s.open ? 0.5 : 0.6);
        await sleep(560);
        click();
        await sleep(140);
        setStack((st) => [...st.filter((x) => x !== id), id]);
        if (s.focus) {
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
  const running = [work("sales"), work("service")];
  const busy = (id: string) => id === "marketing" || id === "insights" || (id === "sales" && done < 1) || (id === "service" && done < 2);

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

              {/* ---------- Mit: das Solvo-OS-Dashboard ---------- */}
              <div className="cmp-dash">
                <header className="cmp-d-top">
                  <span className="flex items-center gap-2">
                    <LogoMark className="h-[18px] w-auto" />
                    <b className="text-[14px] font-semibold tracking-[-0.02em]">{PRODUCT}</b>
                  </span>
                  <nav className="cmp-d-nav">
                    {t.nav.map((label, i) => (
                      <span key={label} className={i === 0 ? "on" : ""}>{label}</span>
                    ))}
                  </nav>
                  <span className="cmp-d-me"><User size={14} /></span>
                </header>

                <div className="cmp-d-body">
                  <aside className="cmp-d-team">
                    <p className="cmp-h">{t.team}</p>
                    <ul>
                      {DEPARTMENTS.map((d, i) => (
                        <li key={d.id}>
                          <PixelAvatar i={i} size={26} glow={false} state={busy(d.id) ? "working" : "idle"} />
                          <span className="truncate">{depts[d.id].name}</span>
                          {d.id === "finance" && !approved ? (
                            <b className="cmp-d-wait">1</b>
                          ) : busy(d.id) ? (
                            <span className="live-dot ml-auto" style={{ ["--c" as string]: d.color }} />
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </aside>

                  <div className="cmp-d-main">
                    <div className="cmp-d-teamrow">
                      {DEPARTMENTS.map((d, i) => (
                        <span key={d.id}>
                          <PixelAvatar i={i} size={30} glow={false} state={busy(d.id) ? "working" : "idle"} />
                          {d.id === "finance" && !approved && <b className="cmp-d-wait">1</b>}
                        </span>
                      ))}
                    </div>
                    <p className="cmp-d-hello">{t.hello}</p>
                    <p key={String(approved)} className="cmp-d-sub t-in">{approved ? t.clear : t.waits}</p>
                    <div className="cmp-d-input">
                      <span>{t.ask}</span>
                      <span className="cmp-send"><ArrowUp size={13} strokeWidth={2.4} /></span>
                    </div>

                    <p className="cmp-h cmp-d-gap">{t.waiting}</p>
                    <div className={`cmp-d-card ${approved ? "ok" : ""}`}>
                      <PixelAvatar i={FIN} size={32} glow={false} />
                      <span className="min-w-0 flex-1">
                        <b>{work("finance").job}</b>
                        <small>{depts.finance.agent} · {work("finance").result}</small>
                      </span>
                      {approved ? (
                        <span className="cmp-d-ok"><Check size={15} strokeWidth={2.6} /> {t.approved}</span>
                      ) : (
                        <span className="cmp-d-btns">
                          <span className="cmp-d-btn ghost">{t.view}</span>
                          <span ref={reg("approve")} className="cmp-d-btn">{t.approve}</span>
                        </span>
                      )}
                    </div>

                    <p className="cmp-h cmp-d-gap">{t.running}</p>
                    <ul className="cmp-d-rows">
                      {running.map((r, k) => {
                        const i = DEPARTMENTS.findIndex((d) => d.id === r.dept);
                        const fin = done > k;
                        return (
                          <li key={r.dept}>
                            <PixelAvatar i={i} size={26} glow={false} state={fin ? "idle" : "working"} />
                            <span className="min-w-0 flex-1 truncate font-medium">{r.job}</span>
                            {fin ? (
                              <span key="d" className="t-in inline-flex flex-none items-center gap-1.5 text-accent">
                                <Check size={14} strokeWidth={2.6} /> {r.result}
                              </span>
                            ) : (
                              <span className="inline-flex flex-none items-center gap-2 text-muted">
                                <span className="spinner" style={{ ["--c" as string]: DEPARTMENTS[i].color }} /> {how.status.working}
                              </span>
                            )}
                          </li>
                        );
                      })}
                    </ul>

                    <div className="cmp-d-appsrow">
                      {DOCK.map((id) => (
                        <span key={id}><ToolLogo id={id} size={15} /></span>
                      ))}
                    </div>
                  </div>

                  <aside className="cmp-d-side">
                    <div className="cmp-d-box">
                      <p className="cmp-h">{t.briefing}</p>
                      <ul className="cmp-d-brief">
                        {t.brief.map(([label, value], i) => (
                          <li key={label}>
                            <span>{label}</span>
                            <b key={i === 0 ? String(approved) : "v"} className={i === 0 ? "t-in" : ""}>
                              {i === 0 ? (approved ? "0" : "1") : value}
                            </b>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="cmp-d-box flex items-center gap-3">
                      <span className="cmp-d-brain"><Brain size={17} strokeWidth={2} /></span>
                      <span className="min-w-0">
                        <b className="block text-[13px] font-semibold">{t.memory}</b>
                        <span className="text-[12px] text-muted">{t.memoryText}</span>
                      </span>
                    </div>
                    <div className="cmp-d-box">
                      <p className="cmp-h">{t.apps}</p>
                      <div className="cmp-d-apps">
                        {DOCK.map((id) => (
                          <span key={id}><ToolLogo id={id} size={16} /></span>
                        ))}
                      </div>
                    </div>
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
