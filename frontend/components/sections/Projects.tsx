"use client";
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
  return (
    <section id="products" aria-labelledby="products-title" className="bg-soft py-16 sm:py-24 lg:py-32">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Heading id="products-title">Our products</Heading>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
              Proprietary AI products currently in active development — built from our engineering work and launching soon.
            </p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue">+ In development</p>
        </div>

        <div className="mt-10 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-14 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:gap-8">
          {products.map((p, i) => (
            <article key={p.title} className="project flex w-[84vw] max-w-[22rem] shrink-0 snap-start flex-col justify-between border border-ink/10 bg-white p-6 sm:p-8 md:w-auto md:max-w-none">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="border border-blue/30 bg-blue/5 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-blue">
                    {p.status} · Coming Soon
                  </span>
                  <span className="font-mono text-xs text-ink/50">0{i + 1}</span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{p.text}</p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {p.highlights.map((item) => (
                    <li key={item} className="border border-ink/15 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.1em] text-ink/70">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-ink/15 pt-4">
                <a
                  href="#contact"
                  onClick={() => discuss("Generative AI", `I would like early access or updates on ${p.title}.`)}
                  className="go inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-blue"
                >
                  Request early access <Arrow />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
