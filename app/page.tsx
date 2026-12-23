import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import {
  CoverageSection,
  CrmInboxSection,
  FinalCta,
  HowItWorks,
  ProblemSection,
  StatsStrip,
  ValueProp,
} from "@/components/home/Sections";
import { ServiceDemo } from "@/components/ServiceDemo";
import { PricingSection } from "@/components/Pricing";
import { FaqList } from "@/components/FaqList";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { faqs, services } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    absolute: "Marketing Agency for Contractors | Websites and Local SEO",
  },
  description:
    "A marketing agency for contractors and home-service businesses: contractor website design, SEO for contractors, local search and automated lead follow-up. $297 a month, $0 setup fee, no long-term contract.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <ProblemSection />
      <ValueProp />
      <CrmInboxSection />

      <div className="border-t border-line/60 bg-base2/30">
        <div className="wrap pt-14 text-center sm:pt-16">
          <SectionHeading
            align="center"
            eyebrow="See it working"
            title="Every service, in action."
            body="Short simulations with sample data. Nothing on this page is a live customer account."
            className="max-w-xl"
          />
        </div>
        {services.map((service, i) => (
          <ServiceDemo key={service.slug} service={service} index={i} />
        ))}
      </div>

      <HowItWorks />
      <PricingSection />
      <CoverageSection />

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="Questions"
              title="Answers before you book."
              body="Still unsure? Email contact@renovreach.com."
            />
          </div>
          <Reveal delay={0.12}>
            <FaqList items={faqs.slice(0, 6)} />
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
