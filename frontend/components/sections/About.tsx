import { Heading } from "../ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-soft py-16 sm:py-24 lg:py-36">
      <div className="wrap">
        <Heading id="about-title" className="max-w-4xl">Technology with purpose. Intelligence with impact.</Heading>
        <div data-reveal className="mt-12 grid gap-8 md:grid-cols-2 lg:ml-auto lg:w-2/3">
          <p className="leading-relaxed text-ink/75">At Bharti Nexus Technologies, we believe technology should solve real-world problems.</p>
          <p className="leading-relaxed text-ink/75">We develop intelligent systems, scalable software, and AI-powered solutions that help businesses move forward.</p>
        </div>
        <div className="mt-16 grid items-start gap-5 md:grid-cols-12">
          <figure data-reveal="image" className="md:col-span-7">
            <img src="/images/about-1.jpg" alt="Engineers collaborating at a minimalist desk beside a sunlit studio window" width={900} height={760} loading="lazy" className="aspect-[6/5] w-full object-cover" />
          </figure>
          <figure data-reveal="image" className="w-3/4 justify-self-end md:col-span-4 md:col-start-9 md:mt-40 md:w-full">
            <img src="/images/about-2.jpg" alt="Brushed aluminum server hardware and optical glass modules in monochrome" width={600} height={750} loading="lazy" className="aspect-[4/5] w-full object-cover" />
          </figure>
        </div>
      </div>
    </section>
  );
}
