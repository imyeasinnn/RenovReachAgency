import type { Metadata } from "next";
import { Clock, Mail, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { services, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 15-minute call with Renov Reach, or email contact@renovreach.com about your website, local SEO or follow-up automation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book a free 15-minute call."
        body="Tell us about your business, or pick a time that suits you."
      />

      <section id="message" className="section">
        <div className="wrap grid items-stretch gap-6 md:grid-cols-2 lg:gap-8">
          <ContactForm />

          <div className="flex h-full flex-col gap-4">
            <div className="rounded-2xl border border-line bg-base2/60 p-6">
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
                Email
              </h3>
              <a
                href={`mailto:${site.email}`}
                className="mt-2 flex items-center gap-2 text-[1rem] font-medium text-ink hover:text-mint"
              >
                <Mail size={16} className="text-emerald" />
                {site.email}
              </a>
              <p className="mt-2 flex items-start gap-2 text-[0.88rem] leading-[1.6] text-muted">
                <Clock size={14} className="mt-1 shrink-0 text-sage" />
                We reply within one business day.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-base2/60 p-6">
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
                Ask about
              </h3>
              <ul className="mt-2.5 grid gap-1.5 sm:grid-cols-2">
                {services.map((s) => (
                  <li key={s.slug} className="text-[0.88rem] text-muted">
                    {s.navTitle}
                  </li>
                ))}
              </ul>
            </div>

            <p className="flex items-start gap-2 rounded-2xl border border-dashed border-line p-4 text-[0.8rem] leading-[1.6] text-muted">
              <ShieldCheck size={14} className="mt-0.5 shrink-0 text-sage" />
              Your details are used only to arrange this call.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
