import { Hero } from "@/components/home/Hero";
import {
  FinalCta,
  HowItWorks,
  Problems,
  ServicesOverview,
  StatsStrip,
  ValueProp,
} from "@/components/home/Sections";
import { ServiceDemo } from "@/components/ServiceDemo";
import { PricingSection } from "@/components/Pricing";
import { FaqList } from "@/components/FaqList";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { faqs, services } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <ValueProp />
      <Problems />
      <ServicesOverview />

      <div className="border-t border-line/60 bg-base2/30">
        <div className="wrap pt-14 text-center sm:pt-16">
          <SectionHeading
            align="center"
            eyebrow="See it working"
            title="Each service, in action."
            body="Short simulations with sample data."
            className="max-w-xl"
          />
        </div>
        {services.map((service, i) => (
          <ServiceDemo key={service.slug} service={service} index={i} />
        ))}
      </div>

      <HowItWorks />
      <PricingSection />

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
            <FaqList items={faqs.slice(0, 5)} />
          </Reveal>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
