/*
 * solvomind mark: a brain made of two 3D puzzle pieces on a charcoal app-icon
 * tile. Lime half with circuit traces = "solvo" (the AI that solves), white half
 * with organic folds = "mind". Generated with Higgsfield (Nano Banana),
 * exported as a 128px PNG with transparent corners: public/logo-mark.png.
 */
export function LogoMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static asset, no optimisation needed
    <img src="/logo-mark.png" alt="" width={128} height={128} className={`shrink-0 ${className}`} />
  );
}

/** Full lockup: mark + wordmark. */
export function LogoLockup({ className = "", small = false }: { className?: string; small?: boolean }) {
  return (
    <span className={`inline-flex items-center ${small ? "gap-2" : "gap-2.5"} ${className}`}>
      <LogoMark className={small ? "h-7 w-7" : "h-8 w-8"} />
      <span className={`font-brand font-extrabold tracking-[-0.01em] text-accent ${small ? "text-[18px]" : "text-xl"}`}>
        solvomind
      </span>
    </span>
  );
}
