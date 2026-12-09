import type { Metadata } from "next";
import { Check, Info, X } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { PricingSection } from "@/components/Pricing";
import { FaqList } from "@/components/FaqList";
import { FinalCta } from "@/components/home/Sections";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { faqs, planIncludes } from "@/lib/content";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "One plan: $347 per month with a $0 setup fee. Website, hosting, local SEO, weekly content, missed-call text-back, review requests, quote forms, CRM and support.",
  alternates: { canonical: "/pricing" },
};

const notIncluded = [
  "Paid ads",
  "Paid directory listings",
  "Custom software",
  "On-site photography",
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="$347 a month. $0 setup."
        body="Website, hosting, SEO, content, automation, forms and CRM in one invoice."
      />

      <PricingSection id="plan" />

      <section className="section">
        <div className="wrap">
          <SectionHeading eyebrow="Included" title="Twelve things, one price." />

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {planIncludes.map((item, i) => (
              <Reveal key={item} delay={(i % 3) * 0.08}>
                <div className="flex h-full items-start gap-3 rounded-xl border border-line bg-card/60 p-4">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald/15 text-emerald">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  <p className="text-[0.95rem] leading-snug text-ink/90">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-line bg-base2/60 p-6">
              <h3 className="flex items-center gap-2 text-[1.05rem] font-semibold text-ink">
                <Info size={16} className="text-sage" /> SMS and calling
              </h3>
              <p className="mt-2 text-[0.95rem] leading-[1.6] text-muted">
                Included in the $347 plan. No contract. Cancel any time, month to month.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-base2/60 p-6">
              <h3 className="text-[1.05rem] font-semibold text-ink">Not included</h3>
              <ul className="mt-3 space-y-2">
                {notIncluded.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.92rem] text-muted">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-line text-muted">
                      <X size={9} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line/60 bg-forest/40">
        <div className="wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <SectionHeading eyebrow="Pricing questions" title="The details that matter." />
          <Reveal delay={0.12}>
            <FaqList items={faqs.filter((f) => ["Pricing", "Cancellation"].includes(f.group))} />
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
