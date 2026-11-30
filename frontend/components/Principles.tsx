"use client";
import { useState } from "react";
import { principles } from "../lib/content";
import { Arrow } from "./ui";

export default function Principles() {
  const [i, setI] = useState(0);
  const move = (step: number) => setI((i + step + principles.length) % principles.length);
  const round = "grid size-12 place-items-center rounded-full border border-ink/30 transition-colors hover:bg-ink hover:text-white";
  return (
    <div>
      <div aria-live="polite" className="min-h-72 md:min-h-64">
        <div key={i} className="enter">
          <p className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-light leading-[1.2] tracking-[-0.025em]">{principles[i].text}</p>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.14em] text-blue">+ {principles[i].title}</p>
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-ink/15 pt-6">
        <p className="font-mono text-xs">0{i + 1} / 0{principles.length}</p>
        <div className="flex gap-3">
          <button type="button" className={round} onClick={() => move(-1)} aria-label="Previous principle"><Arrow className="rotate-180" /></button>
          <button type="button" className={round} onClick={() => move(1)} aria-label="Next principle"><Arrow /></button>
        </div>
      </div>
    </div>
  );
}
