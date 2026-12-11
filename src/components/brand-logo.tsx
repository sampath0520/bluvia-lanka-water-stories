import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

export function FlowMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 42 48" fill="none" className={cn("h-10 w-9", className)} aria-hidden="true">
      <path d="M22 2C18 11 6 20 6 31c0 9 6 15 15 15s15-6 15-15C36 20 27 11 22 2Z" stroke="currentColor" strokeWidth="2.2" />
      <path d="M13 32c5-1 8-5 10-11 2 7 5 10 11 11-2 7-6 11-12 11-5 0-8-4-9-11Z" fill="currentColor" />
      <path d="M12 25c5-2 9-7 11-13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function BrandLogo({ dark = true, compact = false }: { dark?: boolean; compact?: boolean }) {
  return (
    <Link to="/" aria-label="Natural Lanka Water Solutions home" className="group flex shrink-0 items-center gap-3">
      <FlowMark className={cn("transition-transform duration-500 group-hover:-rotate-6", dark ? "text-aqua" : "text-ocean")} />
      {!compact ? (
        <span className={cn("leading-none", dark ? "text-on-dark" : "text-foreground")}>
          <span className="block text-[0.92rem] font-extrabold tracking-[0.055em] sm:text-base">NATURAL LANKA</span>
          <span className="mt-1.5 block text-[0.58rem] font-semibold tracking-[0.24em] opacity-80 sm:text-[0.64rem]">WATER SOLUTIONS</span>
        </span>
      ) : null}
    </Link>
  );
}

export function BluviaWordmark({ className }: { className?: string }) {
  return <span className={cn("font-extrabold tracking-[-0.055em]", className)}>BLUVIA</span>;
}
