/*
 * solvomind mark: an S built from two identical, point-symmetric pieces that
 * interlock without touching – "solvo" and "mind" fitting together.
 * Vector file: public/logo-mark.svg (310×328). Masters and high-res exports
 * live in /brand.
 */
export function LogoMark({ className = "h-8 w-auto" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG, no optimisation needed
    <img src="/logo-mark.svg" alt="" width={310} height={328} className={`shrink-0 ${className}`} />
  );
}

/** Full lockup: mark + wordmark. `name` = "Solvomind" (company, default) or "Solvo OS" (product), same mark (DESIGN.md). */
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
