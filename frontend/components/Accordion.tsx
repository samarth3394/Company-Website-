"use client";
import { useId, useState } from "react";
import { Arrow } from "./ui";

type Item = { title: string; text: string; href?: string };

export default function Accordion({ items, initial = -1, label = false }: { items: Item[]; initial?: number; label?: boolean }) {
  const [open, setOpen] = useState(initial);
  const id = useId();
  return (
    <div className="border-t border-ink/15">
      {items.map((item, i) => {
        const on = open === i;
        return (
          <div key={item.title} className="border-b border-ink/15">
            <h3>
              <button type="button" id={`${id}b${i}`} aria-expanded={on} aria-controls={`${id}p${i}`} onClick={() => setOpen(on ? -1 : i)}
                className={`flex min-h-16 w-full items-center justify-between gap-4 text-left transition-colors hover:text-blue ${label ? "font-mono text-xs uppercase tracking-[0.14em]" : "font-display text-lg md:text-xl"}`}>
                {item.title}
                <span aria-hidden="true" className={`plus ${on ? "open" : ""}`} />
              </button>
            </h3>
            <div id={`${id}p${i}`} role="region" aria-labelledby={`${id}b${i}`} className={`panel ${on ? "open" : ""}`}>
              <div>
                <div className="flex items-end justify-between gap-6 pb-6">
                  <p className="max-w-md text-sm leading-relaxed text-ink/70">{item.text}</p>
                  {item.href && (
                    <a
                      href={item.href}
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent("bn:select-service", {
                            detail: { description: `Interested in ${item.title}.` },
                          })
                        )
                      }
                      className="go inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center p-2 text-blue"
                      aria-label={`Discuss ${item.title}`}
                    >
                      <Arrow />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
