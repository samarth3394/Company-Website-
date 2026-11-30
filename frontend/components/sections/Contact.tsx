import { site } from "../../lib/content";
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
          {(site.email || site.phones.length > 0) && (
            <div className="mt-10 space-y-5 border-t border-white/25 pt-6">
              {site.email && (
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/75">+ Direct email</p>
                  <a href={`mailto:${site.email}`} className="navlink mt-1.5 inline-flex min-h-11 items-center font-display text-lg font-medium text-white sm:text-xl">
                    {site.email}
                  </a>
                </div>
              )}
              {site.phones.length > 0 && (
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.16em] text-white/75">+ Phone</p>
                  <div className="mt-1.5 flex flex-wrap gap-x-5 gap-y-1">
                    {site.phones.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="navlink inline-flex min-h-11 items-center font-display text-base font-medium text-white sm:text-lg">
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
