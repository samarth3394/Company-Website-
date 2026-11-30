import type { Metadata } from "next";
import Link from "next/link";
import Footer from "../../components/Footer";
import { site } from "../../lib/content";

export const metadata: Metadata = {
  title: `Privacy Policy — ${site.name}`,
  description: `How ${site.name} collects, uses, and protects information submitted through our website.`,
};

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-ink/10 bg-white">
        <div className="wrap flex h-20 items-center justify-between">
          <Link href="/" className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
            {site.name}
          </Link>
          <Link href="/" className="navlink inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.14em] text-blue">
            ← Back to home
          </Link>
        </div>
      </header>

      <main className="bg-white py-16 sm:py-24">
        <div className="wrap max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-blue">+ Legal</p>
          <h1 className="mt-4 font-display text-[clamp(2rem,4.5vw,3.25rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
            Privacy Policy
          </h1>
          <p className="mt-4 font-mono text-xs text-ink/60">Effective Date: November 2026 · {site.location}</p>

          <div className="mt-10 space-y-8 border-t border-ink/15 pt-8 text-sm leading-relaxed text-ink/80 sm:text-base">
            <section>
              <h2 className="font-display text-xl font-semibold text-ink">1. Information We Collect</h2>
              <p className="mt-2">
                When you submit an enquiry through our contact form, we collect your full name, work email address,
                company name (if provided), selected service, and project description.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-ink">2. How We Use Your Information</h2>
              <p className="mt-2">
                We use the information you provide solely to respond to your business enquiry, evaluate potential
                projects, and communicate with you regarding {site.name} services and products. We do not sell, rent,
                or trade your personal information to third parties.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-ink">3. Data Storage & Security</h2>
              <p className="mt-2">
                Enquiry details are transmitted securely over HTTPS and retained only for as long as necessary to
                fulfill your request or maintain business correspondence.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-semibold text-ink">4. Your Rights & Contact</h2>
              <p className="mt-2">
                You may request access to, correction of, or deletion of your personal information at any time by
                contacting us at{" "}
                <a href={`mailto:${site.email}`} className="text-blue underline underline-offset-4">
                  {site.email}
                </a>{" "}
                or calling{" "}
                {site.phones.map((phone, idx) => (
                  <span key={phone}>
                    {idx > 0 && " / "}
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="text-blue underline underline-offset-4">
                      {phone}
                    </a>
                  </span>
                ))}
                .
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

