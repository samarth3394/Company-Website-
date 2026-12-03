"use client";
import { useId, useState } from "react";
import { products } from "../../lib/content";
import { Arrow, Heading } from "../ui";

function discuss(service: string, description: string) {
  window.dispatchEvent(
    new CustomEvent("bn:select-service", {
      detail: { service, description },
    })
  );
}

export default function Projects() {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();

  return (
    <section id="products" aria-labelledby="products-title" className="border-t border-ink/10 bg-white py-14 text-ink sm:py-24 lg:py-32">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
        <div>
          <Heading id="products-title">Our products</Heading>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink/70 sm:mt-6 sm:text-base">
            Proprietary AI products currently in active development. Tap any product to view details.
          </p>
        </div>

        <div className="border-t border-ink/15">
          {products.map((p, i) => {
            const isOpen = open === i;
            return (
              <div key={p.title} className="border-b border-ink/15">
                <h3>
                  <button
                    type="button"
                    id={`${id}b${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}p${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-blue sm:py-5"
                  >
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="font-mono text-xs text-ink/45">0{i + 1}</span>
                      <span className="font-display text-lg font-semibold sm:text-xl">{p.title}</span>
                      <span className="border border-ink/15 bg-soft px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-ink/70">
                        {p.status}
                      </span>
                    </div>
                    <span aria-hidden="true" className={`plus ${isOpen ? "open" : ""}`} />
                  </button>
                </h3>

                <div id={`${id}p${i}`} role="region" aria-labelledby={`${id}b${i}`} className={`panel ${isOpen ? "open" : ""}`}>
                  <div>
                    <div className="space-y-4 pb-6 pt-1">
                      <p className="max-w-xl text-sm leading-relaxed text-ink/75">{p.text}</p>
                      <ul className="flex flex-wrap gap-2">
                        {p.highlights.map((tag) => (
                          <li key={tag} className="border border-ink/15 bg-soft px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-ink/75">
                            {tag}
                          </li>
                        ))}
                      </ul>
                      <div className="pt-1">
                        <a
                          href="#contact"
                          onClick={() => discuss("Generative AI", `I would like early access or updates on ${p.title}.`)}
                          className="go inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-blue"
                        >
                          Request early access <Arrow />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
