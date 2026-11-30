import Accordion from "../Accordion";
import { Heading } from "../ui";

export default function Approach() {
  return (
    <section aria-labelledby="approach-title" className="bg-white pt-16 sm:pt-24 lg:pt-36">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-24">
        <div>
          <Heading id="approach-title">Our approach to intelligent technology</Heading>
          <p data-reveal className="mt-8 max-w-md leading-relaxed text-ink/70">
            We combine engineering excellence, artificial intelligence, and innovative thinking to create technology that solves meaningful business challenges.
          </p>
        </div>
        <div data-reveal className="lg:pt-4">
          <Accordion label initial={0} items={[{ title: "++  Our engineering approach", text: "From understanding complex requirements to designing, developing, and deploying intelligent systems, we focus on building reliable and scalable solutions." }]} />
        </div>
      </div>
      <figure data-reveal="image" className="mt-16 lg:mt-24">
        <img src="/images/approach.jpg" alt="Modern architectural engineering studio with glass partitions and natural daylight" width={1600} height={640} loading="lazy" className="h-[18rem] w-full object-cover md:h-[34rem]" />
      </figure>
    </section>
  );
}
