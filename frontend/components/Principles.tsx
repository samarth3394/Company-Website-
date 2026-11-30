"use client";
import { useState } from "react";
import { testimonials } from "../lib/content";
import { Arrow } from "./ui";

export default function Principles() {
  const [i, setI] = useState(0);
  const move = (step: number) => setI((i + step + testimonials.length) % testimonials.length);
  const round = "grid size-12 place-items-center rounded-full border border-ink/30 transition-colors hover:bg-ink hover:text-white";
  const current = testimonials[i];
  return (
    <div>
      <div aria-live="polite" className="min-h-72 md:min-h-64">
        <blockquote key={i} className="enter">
          <p className="font-display text-[clamp(1.5rem,3.2vw,2.6rem)] font-light leading-[1.25] tracking-[-0.025em]">
            “{current.quote}”
          </p>
          <footer className="mt-8">
            <p className="font-display text-base font-semibold text-ink">{current.author}</p>
            <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-blue">+ {current.role}</p>
          </footer>
        </blockquote>
      </div>
      <div className="flex items-center justify-between border-t border-ink/15 pt-6">
        <p className="font-mono text-xs">0{i + 1} / 0{testimonials.length}</p>
        <div className="flex gap-3">
          <button type="button" className={round} onClick={() => move(-1)} aria-label="Previous testimonial"><Arrow className="rotate-180" /></button>
          <button type="button" className={round} onClick={() => move(1)} aria-label="Next testimonial"><Arrow /></button>
        </div>
      </div>
    </div>
  );
}
