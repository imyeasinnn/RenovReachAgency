import type { Metadata } from "next";
import { CalendarCheck, Clock, Mail, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { BookButton } from "@/components/booking/Booking";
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
        body="Three details, then pick a time that suits you."
      />

      <section id="book" className="section">
        <div className="wrap grid gap-6 lg:grid-cols-2 lg:gap-10">
          <div className="rounded-3xl border border-line bg-card/60 p-6 sm:p-8">
            <span className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-emerald/10 text-emerald">
              <CalendarCheck size={20} />
            </span>
            <h2 className="mt-4 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">
              Free 15-minute call
            </h2>
            <p className="mt-2 text-[0.98rem] leading-[1.6] text-muted">
              We look at your site, your area and your follow-up. You leave with a clear next
              step.
            </p>
            <ul className="mt-4 space-y-2 text-[0.92rem] text-muted">
              {["No contract", "$0 setup fee", "One team for all eight services"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <BookButton full />
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-base2/60 p-6">
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">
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
              <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">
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

            <p className="flex items-start gap-2 rounded-2xl border border-dashed border-line p-4 text-[0.8rem] leading-[1.6] text-muted/80">
              <ShieldCheck size={14} className="mt-0.5 shrink-0 text-sage" />
              Your details are used only to arrange this call.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
