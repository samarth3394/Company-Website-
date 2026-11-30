import Principles from "../Principles";
import { Heading } from "../ui";

export default function PrinciplesSection() {
  return (
    <section aria-labelledby="principles-title" className="border-t border-ink/10 bg-white py-16 sm:py-24 lg:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
        <div>
          <Heading id="principles-title">Client voices</Heading>
          <p className="mt-8 max-w-xs text-sm leading-relaxed text-ink/70">What engineering and operations leaders say about working with our team.</p>
        </div>
        <Principles />
      </div>
    </section>
  );
}
