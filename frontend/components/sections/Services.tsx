"use client";
import { services } from "../../lib/content";
import { Arrow, Heading, delay } from "../ui";

// One thin-line icon per service, in the order of the services list.
const icons = [
  "M9 9h14v14H9zM13 4v5M19 4v5M13 23v5M19 23v5M4 13h5M4 19h5M23 13h5M23 19h5",
  "M16 4 4 10l12 6 12-6zM4 16l12 6 12-6M4 22l12 6 12-6",
  "M10 9 3 16l7 7M22 9l7 7-7 7M19 6l-6 20",
  "M9 24h15a5 5 0 0 0 1-9.9A8 8 0 0 0 9.5 13 5.5 5.5 0 0 0 9 24z",
];

function selectService(service: string, item: string) {
  window.dispatchEvent(
    new CustomEvent("bn:select-service", {
      detail: { service, description: `Interested in ${item} (${service}).` },
    })
  );
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="bg-white py-14 sm:py-24 lg:py-36">
      <div className="wrap">
        <div className="flex items-end justify-between gap-6">
          <Heading id="services-title">What we build</Heading>
          <p className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-blue md:hidden">+ Swipe →</p>
          <p className="hidden font-mono text-xs uppercase tracking-[0.16em] md:block">+ Our services</p>
        </div>
        <div className="mt-8 -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-14 md:mx-0 md:grid md:grid-cols-2 md:gap-0 md:overflow-visible md:border-t md:border-ink/15 md:px-0 md:pb-0 lg:grid-cols-4">
          {services.map((s, i) => (
            <article
              key={s.title}
              data-reveal
              style={delay(i * 90)}
              className="service w-[78vw] max-w-[19rem] shrink-0 snap-start border border-ink/15 bg-white p-5 md:w-auto md:max-w-none md:border-x-0 md:border-t-0 md:px-6 md:py-8 lg:border-r lg:last:border-r-0 lg:first:pl-0"
            >
              <div className="flex items-center justify-between">
                <svg width="28" height="28" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true" className="sm:size-8"><path d={icons[i]} /></svg>
                <p className="font-mono text-xs text-blue">0{i + 1}</p>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold leading-snug sm:mt-10 sm:text-xl lg:min-h-14">{s.title}</h3>
              <ul className="mt-3 text-sm lg:mt-6">
                {s.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#contact"
                      onClick={() => selectService(s.title, item)}
                      className="item flex min-h-10 items-center gap-2.5 py-1.5 transition-colors sm:min-h-11 sm:gap-3 sm:py-2"
                    >
                      <Arrow className="shrink-0" />
                      <span>{item}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
