import { insights } from "../../lib/content";
import { Heading } from "../ui";

const layout = ["md:col-span-5", "md:col-span-3 md:col-start-6 md:mt-24", "md:col-span-3 md:col-start-10 md:mt-48"];

export default function Insights() {
  return (
    <section id="insights" aria-labelledby="insights-title" className="bg-soft py-24 lg:py-36">
      <div className="wrap">
        <Heading id="insights-title">Latest insights</Heading>
        <div className="mt-14 grid items-start gap-x-6 gap-y-14 md:grid-cols-12">
          {insights.map((a, i) => (
            <article key={a.title} className={layout[i]}>
              <figure data-reveal="image"><img src={a.image} alt={`${a.title} editorial illustration`} width={800} height={600} loading="lazy" className="aspect-[4/3] w-full object-cover" /></figure>
              <p className="mt-5 font-mono text-[0.68rem] uppercase tracking-[0.14em] text-blue">{a.category}</p>
              <h3 className={`mt-3 font-display font-semibold leading-snug ${i === 0 ? "text-3xl" : "text-lg"}`}>{a.title}</h3>
              <p className="mt-4 border-t border-ink/15 pt-3 text-xs text-ink/70">Coming soon</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
