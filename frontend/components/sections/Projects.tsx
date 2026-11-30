"use client";
import { caseStudies, products } from "../../lib/content";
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
    <>
      <section id="case-studies" aria-labelledby="work-title" className="bg-white pb-16 sm:pb-24 lg:pb-32">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <Heading id="work-title">Case studies</Heading>
            <p className="hidden font-mono text-xs uppercase tracking-[0.16em] text-ink/60 md:block">+ Selected work</p>
          </div>

          <div className="mt-10 space-y-16 sm:mt-14">
            {caseStudies.map((c) => (
              <article key={c.title} className="project grid items-center gap-8 border-t border-ink/15 pt-10 lg:grid-cols-[1.25fr_1fr] lg:gap-14">
                <a
                  href="#contact"
                  onClick={() => discuss("Artificial Intelligence", `I would like to discuss a case study similar to ${c.title}.`)}
                  className="block overflow-hidden"
                >
                  <figure data-reveal="image" className="overflow-hidden">
                    <img
                      src={c.image}
                      alt={`${c.title} — ${c.text}`}
                      width={1200}
                      height={750}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </figure>
                </a>

                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-blue">+ {c.tag}</p>
                  <h3 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">{c.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-ink/80">{c.text}</p>

                  <dl className="mt-6 space-y-4 border-t border-ink/15 pt-5 text-sm">
                    <div>
                      <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink/60">Challenge</dt>
                      <dd className="mt-1 leading-relaxed text-ink/80">{c.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-ink/60">Solution</dt>
                      <dd className="mt-1 leading-relaxed text-ink/80">{c.solution}</dd>
                    </div>
                  </dl>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {c.stack.map((tech) => (
                      <li key={tech} className="border border-ink/15 px-2.5 py-1 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-ink/75">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    onClick={() => discuss("Artificial Intelligence", `I would like to discuss ${c.title} and similar monitoring solutions.`)}
                    className="btn mt-7 w-full justify-center bg-ink text-sm text-white hover:bg-blue sm:w-auto"
                  >
                    Discuss this case study <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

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

          <div className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-2 lg:gap-12">
            {products.map((p) => (
              <article key={p.title} className="project flex flex-col bg-white p-5 sm:p-7">
                <a
                  href="#contact"
                  onClick={() => discuss("Generative AI", `I would like early access / updates on ${p.title}.`)}
                  className="block overflow-hidden"
                >
                  <figure data-reveal="image" className="overflow-hidden">
                    <img
                      src={p.image}
                      alt={`${p.title} — ${p.text}`}
                      width={1200}
                      height={750}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </figure>
                </a>

                <div className="mt-6 flex flex-1 flex-col justify-between">
                  <div>
                    <span className="inline-block border border-blue/30 bg-blue/5 px-2.5 py-1 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-blue">
                      {p.status} · Coming Soon
                    </span>
                    <h3 className="mt-4 font-display text-2xl font-semibold">{p.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink/75">{p.text}</p>
                  </div>

                  <div className="mt-6 border-t border-ink/15 pt-4">
                    <a
                      href="#contact"
                      onClick={() => discuss("Generative AI", `I would like to request early access or a preview of ${p.title}.`)}
                      className="go inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-blue"
                    >
                      Request early access <Arrow />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
