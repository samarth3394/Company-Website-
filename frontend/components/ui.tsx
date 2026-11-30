import type { CSSProperties, ReactNode } from "react";

export const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={`arrow ${className}`} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M2 8h11M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function Heading({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h2 id={id} data-reveal className={`rule font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] ${className}`}>
      {children}
    </h2>
  );
}

export function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Bharti Nexus Technologies, home">
      <img src="/logo-mark-white.png" alt="" width={35} height={40} className="h-10 w-auto" />
      <span className="font-display text-[0.8rem] font-semibold uppercase leading-tight tracking-wide">Bharti Nexus<br />Technologies</span>
    </a>
  );
}
