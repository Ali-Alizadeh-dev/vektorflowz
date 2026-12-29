"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { DeptId } from "@/lib/departments";

/**
 * Avatare der Agenten, gleich wie in Solvomind (solveOS frontend/src/components/agent-figure/, 29.12.2026):
 * flauschige Kugeln, die Ausstattung zeigt die Abteilung, schwebende Gegenstände zeigen, was der Agent gerade tut.
 * Augen zeichnet dieses SVG, damit sie blinzeln und mitlesen.
 * Hier nur, was die Website zeigt: Bilder in public/figuren/<farbe>/ und teile/, Bewegungen in globals.css (.fig-*).
 */
export type Tut = "ruhe" | "gruss" | "melden" | "denken" | "schreiben" | "sortieren" | "recherchieren";

type Figur = {
  bild: string;
  farbe: keyof typeof TON;
  /** Was die Abteilung in den Demos meistens tut */
  arbeit: Tut;
  /** Aus masse.json der App: Breite, Höhe, Augenmitte x, y */
  masse: [number, number, number, number];
};

// Fellfarben, etwas heller: die Kugeln beim Nachdenken
const TON = { blau: "#4b86e8", rosa: "#ec6fa9", gelb: "#f2c14a", tuerkis: "#35b3ad", gruen: "#62b34a", grau: "#b4b4ba", orange: "#f08a49", violett: "#9470e0", petrol: "#2f8f7e" };

// Avatar je Abteilung wie im Katalog der App, Farben wie auf ihrer Anmeldeseite (auth-stage.tsx)
const ABTEILUNG: Record<DeptId, Figur> = {
  sales: { bild: "koffer", farbe: "blau", arbeit: "schreiben", masse: [72.3, 72.7, 35.9, 31.2] },
  marketing: { bild: "megafon", farbe: "rosa", arbeit: "schreiben", masse: [74.2, 74.2, 34.8, 35.4] },
  service: { bild: "headset", farbe: "gelb", arbeit: "schreiben", masse: [81.5, 75.8, 40.6, 38.1] },
  operations: { bild: "zahnrad", farbe: "tuerkis", arbeit: "sortieren", masse: [86.5, 83.1, 42.8, 41.1] },
  finance: { bild: "muenzen", farbe: "gruen", arbeit: "schreiben", masse: [72.3, 72.3, 35.9, 30.9] },
  admin: { bild: "blatt", farbe: "grau", arbeit: "sortieren", masse: [71.5, 73.8, 35.6, 30.7] },
  people: { bild: "ausweis", farbe: "orange", arbeit: "sortieren", masse: [76.2, 78.1, 37.8, 30.9] },
  insights: { bild: "diagramm", farbe: "violett", arbeit: "recherchieren", masse: [72.7, 72.3, 36.0, 31.7] },
};
const HEAD_AGENT: Figur = { bild: "netz", farbe: "petrol", arbeit: "denken", masse: [95.0, 72.8, 48.4, 31.7] };

const figurVon = (dept: DeptId | "head") => (dept === "head" ? HEAD_AGENT : ABTEILUNG[dept]);
export const arbeitVon = (dept: DeptId | "head") => figurVon(dept).arbeit;

/** Adresse mit Kennung gegen alte Bilder im Browser-Speicher (next.config.js) */
const adresse = (ordner: string, name: string) => `/figuren/${ordner}/${name}.webp?v=${process.env.FIGUREN_STAND}`;

/* ---------- Gegenstände ---------- */

// Höhe geteilt durch Breite je Bild
const FORM = { stift: 1.011, blatt: 1.316, lupe: 1.005, buch: 0.701, ablage: 0.581, mappe: 0.782, mappe2: 0.782, glocke: 0.896 };

const TEILE: Partial<Record<Tut, (keyof typeof FORM)[]>> = {
  schreiben: ["blatt", "stift"],
  sortieren: ["ablage", "mappe", "mappe2"],
  recherchieren: ["buch", "lupe"],
  melden: ["glocke"],
};
const ORT: Partial<Record<Tut, [number, number]>> = { schreiben: [77, 81], sortieren: [58, 88], recherchieren: [50, 86], melden: [80, 92] };

/** `an`: Punkt im Bild (0 bis 1), der auf dem Ursprung liegt */
function Bild({ name, breite, an = [0.5, 0.5] }: { name: keyof typeof FORM; breite: number; an?: [number, number] }) {
  const hoehe = breite * FORM[name];
  return <image href={adresse("teile", name)} x={f(-an[0] * breite)} y={f(-an[1] * hoehe)} width={breite} height={f(hoehe)} />;
}

function Arbeit({ tut, id, gross }: { tut: Tut; id: string; gross: number }) {
  const ort = ORT[tut];
  if (!ort) return null;
  return (
    <g transform={`translate(${ort[0]} ${f(ort[1] + (gross - 1) * 12)}) scale(${gross})`}>
      <g key={tut} className="fig-auftritt">
        {tut === "schreiben" && (
          <g transform="rotate(5)">
            <Bild name="blatt" breite={29} />
            {[18, 18, 11].map((lang, i) => (
              <path key={i} d={`M-9 ${i * 6 - 11}h${lang}`} pathLength={1} className={`fig-zeile fig-zeile-${i + 1}`} />
            ))}
            <g className="fig-stift">
              <g className="fig-kritzeln"><Bild name="stift" breite={22} an={[0.02, 0.98]} /></g>
            </g>
          </g>
        )}
        {tut === "sortieren" && (
          <>
            {/* Mappen verschwinden hinter der Vorderkante der Ablage */}
            <clipPath id={`${id}k`}><rect x="-70" y="-70" width="140" height="75" /></clipPath>
            <Bild name="ablage" breite={40} />
            <g clipPath={`url(#${id}k)`}>
              <g className="fig-mappe"><Bild name="mappe" breite={22} /></g>
              <g className="fig-mappe fig-mappe-2"><Bild name="mappe2" breite={22} /></g>
            </g>
          </>
        )}
        {tut === "recherchieren" && (
          <>
            <Bild name="buch" breite={39} />
            <g className="fig-lupe"><Bild name="lupe" breite={24} an={[0.288, 0.293]} /></g>
          </>
        )}
        {tut === "melden" && <g className="fig-glocke"><Bild name="glocke" breite={27} an={[0.5, 1]} /></g>}
      </g>
    </g>
  );
}

/* ---------- Reaktion auf die Maus: alle schauen zum Zeiger, der auf dem Knopf unter dem Zeiger nickt ---------- */

const figuren = new Set<SVGSVGElement>();
const maus = { x: 0, y: 0 };
let bildLauf = 0;
let pause = 0;

// Ein Zuhörer für alle, höchstens einmal je Bild; React zeichnet dabei nichts neu
function schauen() {
  bildLauf = 0;
  const orte = [...figuren].map((s) => ({ s, r: s.getBoundingClientRect() }));
  for (const { s, r } of orte) {
    if (!r.width || r.bottom < 0 || r.top > window.innerHeight) continue;
    const dx = maus.x - (r.left + r.width / 2);
    const dy = maus.y - (r.top + r.height / 2);
    const weit = Math.max(Math.hypot(dx, dy), 120);
    s.style.setProperty("--fig-x", (dx / weit).toFixed(2));
    s.style.setProperty("--fig-y", (dy / weit).toFixed(2));
  }
}

const vorn = (s: SVGSVGElement) => ["--fig-x", "--fig-y"].forEach((v) => s.style.removeProperty(v));

function bewegt(e: PointerEvent) {
  if (e.pointerType !== "mouse") return;
  maus.x = e.clientX;
  maus.y = e.clientY;
  bildLauf ||= requestAnimationFrame(schauen);
  window.clearTimeout(pause);
  pause = window.setTimeout(() => figuren.forEach(vorn), 2500);
}

function useLeben() {
  const ref = useRef<SVGSVGElement>(null);
  const [nah, setNah] = useState(false);
  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!figuren.size) window.addEventListener("pointermove", bewegt, { passive: true });
    figuren.add(svg);
    const knopf = svg.closest("a, button") ?? svg;
    const herein = (e: Event) => (e as PointerEvent).pointerType === "mouse" && setNah(true);
    knopf.addEventListener("pointerenter", herein);
    return () => {
      knopf.removeEventListener("pointerenter", herein);
      figuren.delete(svg);
      if (!figuren.size) window.removeEventListener("pointermove", bewegt);
    };
  }, []);
  return { ref, nah, setNah };
}

/* ---------- Avatar ---------- */

// Augen auf jeder Kugel an derselben Stelle
const MITTE = 50;
const AUGEN = 54;

/**
 * Avatar eines Agenten. `tut` bestimmt Gegenstände und Bewegung.
 * `bald`: Tätigkeiten, die in der Demo bald kommen. Ihre Gegenstände lädt der Avatar vorab, sonst fehlen sie kurz.
 */
export default function AgentFigure({ dept, size, tut = "ruhe", bald, className = "" }: { dept: DeptId | "head"; size: number; tut?: Tut; bald?: Tut[] | false; className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const { bild, farbe, masse } = figurVon(dept);
  const [w, h, mx, my] = masse;
  const { ref, nah, setNah } = useLeben();

  const vorab = bald ? bald.flatMap((b) => (TEILE[b] ?? []).map((t) => adresse("teile", t))).join(" ") : "";
  useEffect(() => {
    for (const src of vorab.split(" ")) if (src) new Image().src = src;
  }, [vorab]);

  const haltung = tut === "ruhe" && nah ? "gruss" : tut;
  const frei = haltung === "ruhe" || haltung === "gruss" || haltung === "melden";
  const summe = [...bild].reduce((n, c) => n + c.charCodeAt(0), 0);

  return (
    <svg
      ref={ref}
      viewBox="8 13 84 84"
      width={size}
      height={size}
      className={`fig flex-none overflow-visible ${nah ? "fig-nah" : ""} ${className}`}
      // Jeder in eigenem Takt, nicht alle gleichzeitig
      style={{ ["--fig-d" as string]: `-${(summe % 30) / 10}s`, ["--fig-t" as string]: `${(4.4 + (summe % 7) * 0.3).toFixed(1)}s` }}
      onAnimationEnd={(e) => {
        if (e.animationName === "fig-nicken" || (e.animationName === "fig-huepfen" && haltung !== "gruss")) setNah(false);
      }}
      aria-hidden
    >
      <radialGradient id={`${id}s`}>
        <stop offset="0" stopColor="#000" stopOpacity="0.34" />
        <stop offset="1" stopColor="#000" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}l`}>
        <stop offset="0.25" stopColor="#ffe9c4" stopOpacity="0.6" />
        <stop offset="1" stopColor="#ffe9c4" stopOpacity="0" />
      </radialGradient>
      <ellipse className="fig-schatten" cx={MITTE} cy="94" rx="27" ry="4" fill={`url(#${id}s)`} />
      <g className="fig-huepf">
        <g className="fig-schweb">
          <g className="fig-neigt">
            <g className={`fig-koerper fig-koerper-${haltung}`}>
              <image href={adresse(farbe, bild)} x={f(MITTE - mx)} y={f(AUGEN - my)} width={w} height={h} />
              <g className={frei ? "fig-schaut" : undefined}>
                <g className={`fig-blick-${haltung}`}>
                  <g className="fig-augen">
                    {[MITTE - 11.4, MITTE + 11.4].map((x) => (
                      <g key={x}>
                        <ellipse cx={x} cy={AUGEN} rx="6" ry="9" fill={`url(#${id}l)`} />
                        <rect x={f(x - 2.1)} y={AUGEN - 4.9} width="4.2" height="9.8" rx="2.1" fill="#fffaf0" />
                      </g>
                    ))}
                  </g>
                </g>
              </g>
            </g>
            {haltung === "denken" && (
              <g fill={TON[farbe]}>
                {[[80, 29, 2.4], [86.5, 21.5, 3.3], [95, 13, 4.4]].map(([x, y, r], i) => (
                  <circle key={x} cx={x} cy={y} r={r} className="fig-punkt" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </g>
            )}
          </g>
          {/* Klein gezeigt sind die Gegenstände etwas größer, damit man sie erkennt */}
          <Arbeit tut={haltung} id={id} gross={size < 48 ? 1.18 : 1} />
        </g>
      </g>
    </svg>
  );
}

const f = (v: number) => +v.toFixed(2);
