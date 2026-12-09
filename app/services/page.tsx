import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServiceDemo } from "@/components/ServiceDemo";
import { FinalCta } from "@/components/home/Sections";
import { Icon } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Website design, local SEO, weekly content, missed-call text automation, review requests, quote forms, CRM and website maintenance — one plan for local service businesses.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Eight services. One growth system."
        body="All eight are in the $347 plan, built to work together."
      />

      <section className="border-b border-line/60 bg-base2/40">
        <div className="wrap py-6">
          <div className="flex flex-wrap gap-2">
            {services.map((s) => (
              <a
                key={s.slug}
                href={`#${s.slug}`}
                className="flex items-center gap-2 rounded-full border border-line bg-white/[0.02] px-3.5 py-2 text-[0.8rem] font-medium text-muted transition-colors hover:border-sage/40 hover:text-ink"
              >
                <Icon name={s.icon} size={13} className="text-emerald" />
                {s.navTitle}
              </a>
            ))}
          </div>
        </div>
      </section>

      {services.map((service, i) => (
        <div key={service.slug} className={i % 2 === 0 ? "" : "bg-forest/30"}>
          <ServiceDemo service={service} index={i} />
        </div>
      ))}

      <section className="section border-t border-line/60">
        <div className="wrap">
          <div className="grid gap-6 rounded-3xl border border-line bg-card/60 p-7 sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <h2 className="h2 max-w-xl text-balance">All eight. $347 a month.</h2>
              <p className="lead mt-3 max-w-lg">
                No setup fee. No per-service upsells. SMS usage is included. No contract, cancel any time.
              </p>
            </div>
            <div>
              <BookButton full />
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
