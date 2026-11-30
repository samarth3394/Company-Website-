import { categories, technologies } from "../../lib/content";
import { Arrow } from "../ui";

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-svh flex-col overflow-hidden bg-blue text-white">
      <div className="waves" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap relative flex flex-1 flex-col justify-center pt-28 pb-12">
        <div className="frame relative border-y border-white/20 py-10 sm:py-12 lg:py-16">
          <div className="grid items-end gap-8 sm:gap-10 lg:grid-cols-[1.7fr_1fr]">
            <h1 id="hero-title" className="font-display text-[clamp(2.15rem,7.6vw,7rem)] font-semibold leading-[1.04] tracking-[-0.045em]">
              <span className="line"><span>Engineering</span></span>
              <span className="line"><span style={{ animationDelay: "120ms" }}>Intelligence</span></span>
            </h1>
            <div className="enter lg:border-l lg:border-white/25 lg:pl-10" style={{ animationDelay: "450ms" }}>
              <p className="max-w-sm text-base leading-relaxed text-white/90">
                We build intelligent technology solutions that transform complex challenges into scalable digital possibilities.
              </p>
              <div className="mt-7 flex flex-col gap-3 text-sm sm:mt-8 sm:flex-row sm:flex-wrap">
                <a href="#solutions" className="btn w-full justify-center bg-white text-ink hover:bg-soft sm:w-auto">Explore Our Solutions <Arrow /></a>
                <a href="#contact" className="btn w-full justify-center border border-white/50 hover:bg-white hover:text-ink sm:w-auto">Let’s Talk</a>
              </div>
            </div>
          </div>
        </div>
        <ul className="enter mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 font-mono text-[0.7rem] uppercase tracking-[0.16em] sm:grid-cols-2 lg:grid-cols-4" style={{ animationDelay: "650ms" }}>
          {categories.map((c) => <li key={c} className="flex gap-2"><span aria-hidden="true">+</span>{c}</li>)}
        </ul>
      </div>
      <div className="relative border-t border-white/20">
        <p className="sr-only">Technology ecosystem: {technologies.join(", ")}</p>
        <div className="ticker py-6" aria-hidden="true">
          <div>
            {[0, 1].map((half) => (
              <ul key={half}>
                {[...technologies, ...technologies].map((t, i) => <li key={i}><span>+</span>{t}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
