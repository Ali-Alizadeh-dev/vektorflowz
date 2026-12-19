import { useId } from "react";
import { DEPARTMENTS } from "@/lib/departments";

/**
 * Pixel-Figuren der acht Agenten nach Alis Vorlage (07.12.2026), gleich wie in Solvomind (frontend/src/components/pixel-agent.tsx):
 * kompakter Körper aus abgerundeten Würfeln, große ovale Augen, kurze Füße. Leicht von oben rechts gesehen,
 * schwebt über einem weichen Schatten.
 *  #  Körper (Abteilungsfarbe)   h  hell   k  Gold (Krone)   d  Graphit (Kopfhörer)
 * Zustände: idle = schweben und blinzeln, working = schneller schweben. Bewegung in globals.css (.px-*).
 */
const SPRITES: { rows: string[]; eyes: [number, number, number] }[] = [
  // 0 Vertrieb – zwei Antennen
  { rows: ["..h...h..", "..#...#..", "..#####..", ".#######.", ".#######.", "..#####..", "...#.#..."], eyes: [3.5, 5.5, 3.45] },
  // 1 Marketing – Ohren
  { rows: [".#.....#.", ".##...##.", ".#######.", ".#######.", ".#######.", "..#####..", "...#.#..."], eyes: [3.5, 5.5, 3.45] },
  // 2 Kundenservice – Kopfhörer
  { rows: ["..ddddd..", ".d.###.d.", ".d#####d.", "d#######d", "d#######d", "..#####..", "...#.#..."], eyes: [3.5, 5.5, 3.5] },
  // 3 Betrieb – Kiste mit Antenne
  { rows: ["....h....", "....#....", ".#######.", ".#######.", ".#######.", ".#######.", "..#...#.."], eyes: [3.5, 5.5, 3.6] },
  // 4 Finanzen / Buchhaltung – Käfer mit Fühlern
  { rows: [".#.....#.", "..#...#..", "..#####..", ".#######.", ".#######.", ".#######.", "..#...#.."], eyes: [3.5, 5.5, 3.5] },
  // 5 Verwaltung – Blatt mit Eselsohr
  { rows: ["..####...", "..####h..", "..#####..", "..#####..", "..#####..", "..#####..", "...#.#..."], eyes: [3.5, 5.5, 3.1] },
  // 6 Personal – Herz
  { rows: [".##...##.", "####.####", "#########", "#########", ".#######.", "..#####..", "...###...", "....#...."], eyes: [3.5, 5.5, 2.9] },
  // 7 Analyse – Qualle
  { rows: ["...###...", "..#####..", ".#######.", ".#######.", ".#######.", ".#.#.#.#.", "..#...#.."], eyes: [3.5, 5.5, 3.3] },
  // 8 Zentrale (Orchestrator) – Krone
  { rows: ["..k.k.k..", "..kkkkk..", "..#####..", ".#######.", ".#######.", "..#####..", "...#.#..."], eyes: [3.5, 5.5, 3.45] },
]

/* ---------- Geometrie: einmal pro Figur berechnet, Farben kommen über die Verläufe ---------- */

type Kind = "#" | "h" | "k" | "d"
const KINDS: Kind[] = ["#", "h", "k", "d"]
const DX = 0.16 // Tiefe nach rechts
const DY = -0.36 // Tiefe nach oben (Blick leicht von oben)
const G = 0.045 // Fuge zwischen den Würfeln
const R = 0.24 // Rundung der Würfel
const RI = 0.09 // Rundung von Ober- und Seitenflächen
const f = (v: number) => +v.toFixed(3)

/** Abgerundetes Rechteck als Pfad-Stück (wenige Pfade statt vieler Elemente, damit viele Figuren leicht bleiben). */
function rr(x: number, y: number, w: number, h: number, r: number) {
  return `M${f(x + r)} ${f(y)}h${f(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${f(h - 2 * r)}a${r} ${r} 0 0 1 -${r} ${r}h-${f(w - 2 * r)}a${r} ${r} 0 0 1 -${r} -${r}v-${f(h - 2 * r)}a${r} ${r} 0 0 1 ${r} -${r}z`
}
const cube = (x: number, y: number) => rr(x + G, y + G, 1 - 2 * G, 1 - 2 * G, R)
const poly = (pts: number[][]) => "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "z"

type Part = { kind: Kind; back: string; tops: string; sides: string; front: string }
type Geo = { y0: number; parts: Part[]; all: string; shine: string; eyes: [number, number, number] }

function build(s: (typeof SPRITES)[number]): Geo {
  const cs: { x: number; y: number; k: Kind }[] = []
  s.rows.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && cs.push({ x, y, k: ch as Kind })))
  const used = new Set(cs.map((c) => `${c.x},${c.y}`))
  const parts = KINDS.map((kind): Part => {
    const own = cs.filter((c) => c.k === kind)
    return {
      kind,
      // Körper nach hinten: dunkle Füllung, die in den Fugen sichtbar ist
      back: [1, 0.66, 0.33].map((t) => own.map((c) => cube(c.x + t * DX, c.y + t * DY)).join("")).join(""),
      // Oberseite nur, wo darüber kein Würfel sitzt; rechte Seite nur, wo rechts frei ist
      tops: own
        .filter((c) => !used.has(`${c.x},${c.y - 1}`))
        .map((c) => {
          const x0 = c.x + G + R * 0.6, x1 = c.x + 1 - G - R * 0.2, y0 = c.y + G + RI
          return poly([[x0, y0], [x1, y0], [x1 + DX, y0 + DY + RI / 2], [x0 + DX, y0 + DY + RI / 2]])
        })
        .join(""),
      sides: own
        .filter((c) => !used.has(`${c.x + 1},${c.y}`))
        .map((c) => {
          const x0 = c.x + 1 - G - RI, y0 = c.y + G + R * 0.6, y1 = c.y + 1 - G - R * 0.4
          return poly([[x0, y0], [x0 + DX, y0 + DY], [x0 + DX, y1 + DY], [x0, y1]])
        })
        .join(""),
      front: own.map((c) => cube(c.x, c.y)).join(""),
    }
  }).filter((p) => p.front)
  return {
    y0: (8 - s.rows.length) / 2,
    parts,
    all: cs.map((c) => cube(c.x, c.y)).join(""),
    shine: cs.map((c) => rr(c.x + 0.18, c.y + 0.13, 0.42, 0.14, 0.07)).join(""),
    eyes: s.eyes,
  }
}
const GEO = SPRITES.map(build)

/* ---------- Farben ---------- */

function rgb(c: string) {
  const n = /^#[0-9a-f]{6}$/i.test(c) ? parseInt(c.slice(1), 16) : 0x7cc22b
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}
/** Mischt Farbe a mit b (t = Anteil von b). */
function mix(a: string, b: string, t: number) {
  const A = rgb(a), B = rgb(b)
  return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join("")
}
const W = "#ffffff", K = "#000000"
const tone = (kind: Kind, c: string) => (kind === "#" ? c : kind === "h" ? mix(c, W, 0.5) : kind === "k" ? "#f5b82e" : "#3b4150")

export default function PixelAvatar({ i, size = 32, state = "idle", glow = true }: { i: number; size?: number; state?: "idle" | "working" | "done"; glow?: boolean }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "")
  // i = 8: die Zentrale mit Krone, in Petrol wie in Solvomind (solveOS frontend/src/components/pixel-agent.tsx)
  const g = GEO[i === 8 ? 8 : i % 8]
  const c = i === 8 ? "#1f6f5c" : DEPARTMENTS[i % DEPARTMENTS.length].color
  const [ex1, ex2, ey] = g.eyes
  const working = state === "working"
  return (
    <svg
      viewBox="-0.6 -1 10.2 10.6"
      width={size}
      height={size}
      className={`px-av flex-none ${working ? "px-working" : "px-idle"}`}
      style={{
        ["--px-d" as string]: `-${(i * 7) % 30 / 10}s`,
        filter: glow ? `drop-shadow(0 0 ${size / 8}px color-mix(in srgb, ${c} 70%, transparent))` : undefined,
      }}
      aria-hidden
    >
      <defs>
        {g.parts.map(({ kind }) => {
          const k = tone(kind, c)
          const n = KINDS.indexOf(kind)
          return (
            <g key={kind}>
              {/* Vorderseite: oben etwas heller, unten etwas satter – wiederholt sich in jeder Reihe */}
              <linearGradient id={`${id}f${n}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1" spreadMethod="repeat">
                <stop offset="0" stopColor={mix(k, W, 0.2)} />
                <stop offset="0.45" stopColor={k} />
                <stop offset="1" stopColor={mix(k, K, 0.1)} />
              </linearGradient>
              <linearGradient id={`${id}s${n}`} gradientUnits="userSpaceOnUse" x1="0" y1={DY} x2="0" y2={1 + DY} spreadMethod="repeat">
                <stop offset="0" stopColor={mix(k, K, 0.12)} />
                <stop offset="1" stopColor={mix(k, K, 0.32)} />
              </linearGradient>
            </g>
          )
        })}
        {/* Licht von oben links über die ganze Figur */}
        <linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1="1" y1="0" x2="8" y2="7.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.14" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id={`${id}e`} cx="0.4" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#2b2a4a" />
          <stop offset="1" stopColor="#0b0a17" />
        </radialGradient>
        <radialGradient id={`${id}sh`}>
          <stop offset="0" stopColor="#000" stopOpacity="0.4" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="px-shadow" cx="4.6" cy="9.05" rx="3.2" ry="0.42" fill={`url(#${id}sh)`} />
      <g className="px-body">
        <g transform={`translate(0 ${g.y0})`}>
          {g.parts.map((p) => <path key={`b${p.kind}`} d={p.back} fill={mix(tone(p.kind, c), K, 0.34)} />)}
          {g.parts.map((p) => {
            const n = KINDS.indexOf(p.kind)
            const top = mix(tone(p.kind, c), W, 0.3)
            return (
              <g key={`t${p.kind}`} strokeWidth={RI * 2} strokeLinejoin="round">
                {p.tops && <path d={p.tops} fill={top} stroke={top} />}
                {p.sides && <path d={p.sides} fill={`url(#${id}s${n})`} stroke={`url(#${id}s${n})`} />}
              </g>
            )
          })}
          {g.parts.map((p) => <path key={`f${p.kind}`} d={p.front} fill={`url(#${id}f${KINDS.indexOf(p.kind)})`} />)}
          <path d={g.all} fill={`url(#${id}l)`} />
          <path d={g.shine} fill="#fff" fillOpacity={0.3} />
          <g className="px-eyes">
            {[ex1, ex2].map((x) => (
              <g key={x}>
                <ellipse cx={x} cy={ey} rx="0.41" ry="0.8" fill={`url(#${id}e)`} />
                <ellipse cx={f(x - 0.12)} cy={f(ey - 0.36)} rx="0.15" ry="0.18" fill="#fff" />
                <circle cx={f(x + 0.14)} cy={f(ey + 0.36)} r="0.07" fill="#fff" fillOpacity={0.55} />
              </g>
            ))}
          </g>
        </g>
      </g>
    </svg>
  )
}
