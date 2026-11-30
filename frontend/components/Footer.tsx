import { nav, services, site } from "../lib/content";
import { Logo } from "./ui";

export default function Footer() {
  const title = "mb-5 font-mono text-xs uppercase tracking-[0.14em] text-white";
  return (
    <footer className="footer bg-ink pt-20 text-white/75">
      <div className="wrap">
        <div className="grid gap-12 text-sm sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.2fr_1.2fr]">
          <div className="text-white">
            <Logo />
            <p className="mt-6 max-w-xs text-white/75">{site.description}</p>
          </div>
          <nav aria-label="Company">
            <h2 className={title}>Company</h2>
            <ul className="space-y-2.5">
              {[...nav.main, ...nav.side, { label: "Contact Us", href: "#contact" }].map((l) => <li key={l.href}><a className="navlink" href={`/${l.href}`}>{l.label}</a></li>)}
            </ul>
          </nav>
          <nav aria-label="Services">
            <h2 className={title}>Our services</h2>
            <ul className="space-y-2.5">{services.map((s) => <li key={s.title}><a className="navlink" href="/#services">{s.title}</a></li>)}</ul>
          </nav>
          <div>
            <h2 className={title}>Connect</h2>
            <ul className="space-y-2.5">
              {site.email && <li><a className="navlink" href={`mailto:${site.email}`}>{site.email}</a></li>}
              {site.phones.map((phone) => (
                <li key={phone}><a className="navlink" href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a></li>
              ))}
              <li>{site.location}</li>
              <li><a className="navlink" href="#contact">Send us a message</a></li>
              <li><a className="navlink" href="/privacy">Privacy Policy</a></li>
              {site.socials.map((s) => <li key={s.href}><a className="navlink" href={s.href} rel="noreferrer">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
        <p className="mt-24 font-display text-[clamp(2rem,5.6vw,5rem)] font-medium leading-[1.1] tracking-[-0.04em] text-white">
          Engineering Intelligence.<br />Building Tomorrow.
        </p>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-8 text-xs sm:mt-16">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <a href="#home" className="navlink inline-flex min-h-11 items-center gap-2 font-mono uppercase tracking-[0.14em] text-white">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
