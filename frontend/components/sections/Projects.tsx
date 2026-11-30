"use client";
import { projects } from "../../lib/content";
import { Arrow, Heading } from "../ui";

const layout = ["md:col-span-8", "md:col-span-4 md:mt-48", "md:col-span-7 md:col-start-4"];

function discussProject(title: string) {
  window.dispatchEvent(
    new CustomEvent("bn:select-service", {
      detail: { service: "Artificial Intelligence", description: `I would like to discuss a solution similar to ${title}.` },
    })
  );
}

export default function Projects() {
  return (
    <section aria-labelledby="work-title" className="bg-white pb-16 sm:pb-24 lg:pb-36">
      <div className="wrap">
        <Heading id="work-title">Selected work</Heading>
        <div className="mt-10 grid items-start gap-x-6 gap-y-12 sm:mt-14 md:grid-cols-12 md:gap-y-16">
          {projects.map((p, i) => (
            <article key={p.title} className={`project ${layout[i]}`}>
              <a href="#contact" onClick={() => discussProject(p.title)} className="group block">
                <figure data-reveal="image" className="overflow-hidden">
                  <img src={p.image} alt={`${p.title} — ${p.text}`} width={1200} height={750} loading="lazy" className={`w-full object-cover ${i === 1 ? "aspect-[4/5]" : "aspect-[16/10]"}`} />
                </figure>
                <div className="mt-5 flex items-center justify-between border-b border-ink/15 pb-3">
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">{p.title}</h3>
                  <span className="go inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-blue">
                    Discuss <Arrow />
                  </span>
                </div>
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink/70">{p.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
