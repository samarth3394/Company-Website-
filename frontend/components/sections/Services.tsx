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
    <section id="services" aria-labelledby="services-title" className="bg-white py-16 sm:py-24 lg:py-36">
      <div className="wrap">
        <div className="flex items-end justify-between gap-6">
          <Heading id="services-title">What we build</Heading>
          <p className="hidden font-mono text-xs uppercase tracking-[0.16em] md:block">+ Our services</p>
        </div>
        <div className="mt-10 grid border-t border-ink/15 sm:mt-14 md:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <article key={s.title} data-reveal style={delay(i * 90)} className="service border-b border-ink/15 py-7 md:px-6 lg:border-r lg:py-8 lg:last:border-r-0 lg:first:pl-0">
              <div className="flex items-center justify-between">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d={icons[i]} /></svg>
                <p className="font-mono text-xs text-blue">0{i + 1}</p>
              </div>
              <h3 className="mt-8 font-display text-xl font-semibold leading-snug lg:mt-10 lg:min-h-14">{s.title}</h3>
              <ul className="mt-4 text-sm lg:mt-6">
                {s.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#contact"
                      onClick={() => selectService(s.title, item)}
                      className="item flex min-h-11 items-center gap-3 py-2 transition-colors"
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
