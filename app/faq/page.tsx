import type { Metadata } from "next";
import { Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FaqList } from "@/components/FaqList";
import { FinalCta } from "@/components/home/Sections";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/booking/Booking";
import { faqs, site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contractor Marketing FAQ | Pricing and Process",
  description:
    "Answers about the website, hosting, local SEO, content, missed-call text-back, reviews, pricing, SMS usage and cancellation.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Ask before you sign up."
        body="Straight answers. No sales call needed."
      />

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.62fr_1.38fr] lg:gap-14">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <h2 className="h3">Still unsure?</h2>
              <p className="mt-2 text-[0.95rem] leading-[1.6] text-muted">
                Send a question and get a direct answer.
              </p>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-flex items-center gap-2 text-[0.92rem] font-medium text-ink hover:text-mint"
              >
                <Mail size={15} className="text-emerald" /> {site.email}
              </a>
              <div className="mt-6 rounded-2xl border border-line bg-card/50 p-5">
                <p className="text-[0.92rem] leading-[1.6] text-muted">
                  A 15-minute call covers your services, your area and the plan.
                </p>
                <div className="mt-4">
                  <BookButton full size="sm" />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <FaqList filterable defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
