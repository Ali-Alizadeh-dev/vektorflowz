/*
 * Solvomind mark (Ali, 21.12.2026): a large L and a small square top right,
 * grid 4 : 1 : 4, rotated 8°, colour #A6DD5B. Same as solveOS logo-mark.svg.
 * Vector file: public/logo-mark.svg (square). Masters and exports live in /brand.
 */
export function LogoMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimisation needed
    <img src="/logo-mark.svg" alt="" width={408} height={408} className={`shrink-0 ${className}`} />
  );
}

/** Full lockup: mark + wordmark. */
export function LogoLockup({ className = "", small = false, name = "Solvomind" }: { className?: string; small?: boolean; name?: string }) {
  return (
    <span className={`inline-flex items-center ${small ? "gap-2.5" : "gap-3"} ${className}`}>
      <LogoMark className={small ? "h-[25px] w-auto" : "h-[28px] w-auto"} />
      <span
        className={`-translate-y-[0.03em] font-sans font-semibold leading-none tracking-[-0.03em] text-fg ${small ? "text-[21px]" : "text-[23px]"}`}
      >
        {name}
      </span>
    </span>
  );
}
