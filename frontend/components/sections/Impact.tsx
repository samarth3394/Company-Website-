"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { capabilities } from "../../lib/content";
import { delay } from "../ui";

function PercentCounter({ target, active }: { target: number; active: boolean }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVal(target);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(Math.round(eased * target));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return <span className="font-mono text-lg font-medium tabular-nums text-white sm:text-xl">{val}%</span>;
}

export default function Impact() {
  const listRef = useRef<HTMLUListElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="impact-title" className="bg-blue py-16 text-white sm:py-24 lg:py-36">
      <div className="wrap">
        <p className="border-t border-dotted border-white/50 pt-5 font-mono text-xs uppercase tracking-[0.16em]">++ Our impact</p>
        <h2 id="impact-title" data-reveal className="mt-12 max-w-4xl font-display text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.12] tracking-[-0.035em]">
          Building technology for a smarter future.
        </h2>
        <ul ref={listRef} className="mt-14 grid gap-x-24 gap-y-12 sm:mt-20 md:grid-cols-2 md:gap-y-14">
          {capabilities.map((c, i) => (
            <li key={c.title} data-reveal style={delay((i % 2) * 140)}>
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-2xl font-medium lg:text-3xl">{c.title}</h3>
                <PercentCounter target={c.percent} active={visible} />
              </div>
              <p className="mt-2 text-sm text-white/85 md:min-h-10">{c.text}</p>
              <div className="bars mt-5" aria-hidden="true">
                <i style={{ "--p": c.percent / 100 } as CSSProperties} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
