import ContactForm from "../ContactForm";
import { delay } from "../ui";

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-blue py-16 text-white sm:py-24 lg:py-36">
      <div className="waves soft-waves" aria-hidden="true"><i /><i /></div>
      <div className="wrap relative grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-24">
        <div data-reveal style={delay(0)}>
          <h2 id="contact-title" className="font-display text-[clamp(2.4rem,5vw,4.25rem)] font-semibold leading-[1.08] tracking-[-0.035em]">Have an idea?<br />Let’s build it.</h2>
          <p className="mt-8 max-w-sm leading-relaxed text-white/90">Let’s discuss how intelligent technology can help bring your next big idea to life.</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
