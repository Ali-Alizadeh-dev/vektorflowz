"use client";

import { useEffect, Fragment } from "react";
import { FileText, Globe } from "lucide-react";
import { tool, logoColor } from "@/lib/tools";
import PixelAvatar from "./PixelAvatar";

/** Ein einziger IntersectionObserver für alle .rv-Elemente der Seite. */
export function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll(".rv:not(.in)");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/** Agent als Pixel-Figur in der Farbe seiner Abteilung. */
export function AgentOrb({ i, size = 40, state = "idle" }: { i: number; size?: number; state?: "idle" | "working" | "done" }) {
  return <PixelAvatar i={i} size={size} state={state} glow={false} />;
}

/** Tool-Logo: offizielles Icon aus simple-icons oder farbiges Kürzel. „file“ = Datei im Firmenwissen, „web“ = gelesene Webseite. */
export function ToolLogo({ id, size = 16 }: { id: string; size?: number }) {
  if (id === "file") return <FileText size={size} className="flex-none text-fg/80" aria-hidden />;
  if (id === "web") return <Globe size={size} className="flex-none text-fg/80" aria-hidden />;
  const t = tool(id);
  if (t.icon) {
    return (
      <svg viewBox="0 0 24 24" width={size} height={size} aria-label={t.name} role="img" className="flex-none">
        <path d={t.icon.path} fill={logoColor(t.icon.hex)} />
      </svg>
    );
  }
  const m = t.mono!;
  return (
    <span
      aria-label={t.name}
      role="img"
      className="inline-grid place-items-center flex-none rounded-[5px] font-bold text-white leading-none"
      style={{ width: size, height: size, background: m.color, fontSize: size * (m.text.length > 1 ? 0.42 : 0.56) }}
    >
      {m.text}
    </span>
  );
}

/**
 * Rendert einen Antworttext. „[1]“ wird zum Quellen-Marker.
 * Mit `animate` erscheint der Text Wort für Wort.
 */
/** Anzahl der Wörter (inkl. Quellen-Marker) – für Wort-für-Wort-Streaming. */
export function wordCount(text: string) {
  return text.split(/(\s+|\[\d+\])/).filter((p) => p !== "" && !/^\s+$/.test(p)).length;
}

export function Answer({ text, animate = true, step = 0.045, count }: { text: string; animate?: boolean; step?: number; count?: number }) {
  const parts = text.split(/(\s+|\[\d+\])/).filter((p) => p !== "");
  let n = 0;
  let shown = 0;
  return (
    <>
      {parts.map((p, k) => {
        const m = p.match(/^\[(\d+)\]$/);
        if (/^\s+$/.test(p)) return count != null && shown >= count ? null : <Fragment key={k}>{p}</Fragment>;
        if (count != null) {
          if (shown >= count) return null;
          shown++;
        }
        // Mit `count` blendet jedes neu hinzukommende Wort sofort ein (keine Staffelung)
        const delay = animate && count == null ? `${(n++ * step).toFixed(3)}s` : undefined;
        const cls = animate ? "w" : undefined;
        if (m) {
          return (
            <span key={k} className={cls} style={{ animationDelay: delay }}>
              <span className="src">{m[1]}</span>
            </span>
          );
        }
        return (
          <span key={k} className={cls} style={{ animationDelay: delay }}>
            {p}
          </span>
        );
      })}
    </>
  );
}

export function SectionHead({ title, sub, className = "" }: { title: string; sub?: string; className?: string }) {
  return (
    <div className={`rv ${className}`}>
      <h2 className="h2">{title}</h2>
      {sub && <p className="lead mt-5">{sub}</p>}
    </div>
  );
}
