import { capabilities } from "../../lib/content";
import { delay } from "../ui";

export default function Impact() {
  return (
    <section aria-labelledby="impact-title" className="bg-blue py-16 text-white sm:py-24 lg:py-36">
      <div className="wrap">
        <p className="border-t border-dotted border-white/50 pt-5 font-mono text-xs uppercase tracking-[0.16em]">++ Our impact</p>
        <h2 id="impact-title" data-reveal className="mt-12 max-w-4xl font-display text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[1.12] tracking-[-0.035em]">
          Building technology for a smarter future.
        </h2>
        <ul className="mt-20 grid gap-x-24 gap-y-14 md:grid-cols-2">
          {capabilities.map((c, i) => (
            <li key={c.title} data-reveal style={delay((i % 2) * 140)}>
              <h3 className="font-display text-2xl font-medium lg:text-3xl">{c.title}</h3>
              <p className="mt-2 text-sm text-white/85 md:min-h-10">{c.text}</p>
              {/* Decorative: always fills completely so it never reads as a score. */}
              <div className="bars mt-5" aria-hidden="true"><i /></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
