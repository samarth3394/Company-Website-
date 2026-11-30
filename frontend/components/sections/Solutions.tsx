import { solutions } from "../../lib/content";
import Accordion from "../Accordion";
import { Heading } from "../ui";

export default function Solutions() {
  return (
    <section id="solutions" aria-labelledby="solutions-title" className="bg-white py-16 sm:py-24 lg:py-36">
      <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.35fr] lg:gap-24">
        <Heading id="solutions-title" className="self-start">Solutions designed to move businesses forward.</Heading>
        <div data-reveal><Accordion items={solutions.map((s) => ({ ...s, href: "#contact" }))} /></div>
      </div>
    </section>
  );
}
