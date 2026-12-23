import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { ServiceDemo } from "@/components/ServiceDemo";
import { FinalCta } from "@/components/home/Sections";
import { Icon } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Digital Marketing Services for Contractors",
  description:
    "Digital marketing for contractors in one plan: contractor website design, local SEO, Google Business Profile work, blog content, missed-call text back, review requests, CRM and hosting. $297 a month.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Eight services. One growth system."
        body="All eight are in the $297 plan, built to work together."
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
          <h2 className="h3">Service pages by trade</h2>
          <p className="mt-2 max-w-xl text-[0.95rem] leading-[1.6] text-muted">
            Each page covers the searches, pages and content for one trade.
          </p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { href: "/contractor-seo", label: "Contractor SEO" },
              { href: "/website-design-for-contractors", label: "Contractor websites" },
              { href: "/plumber-marketing", label: "Plumber marketing" },
              { href: "/hvac-marketing", label: "HVAC marketing" },
              { href: "/electrician-marketing", label: "Electrician marketing" },
              { href: "/roofing-company-marketing", label: "Roofing marketing" },
              { href: "/local-seo-services", label: "Local SEO" },
              { href: "/home-service-business-marketing", label: "Home service marketing" },
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex h-full items-center rounded-xl border border-line bg-card/60 px-4 py-3 text-[0.9rem] font-medium text-ink transition-colors hover:border-sage/40 hover:bg-[#1a2c22]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-t border-line/60">
        <div className="wrap">
          <h2 className="h3">Cities we work with remotely</h2>
          <p className="mt-2 max-w-xl text-[0.95rem] leading-[1.6] text-muted">
            Local SEO and website work for contractors in five markets. Each page covers the
            searches, seasons and suburbs of that city.
          </p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/seo-for-contractors-indianapolis", label: "Indianapolis contractor SEO" },
              { href: "/seo-for-contractors-laredo", label: "Laredo SEO for contractors" },
              { href: "/seo-for-contractors-el-paso", label: "El Paso contractor marketing" },
              { href: "/seo-for-contractors-corpus-christi", label: "Corpus Christi local SEO" },
              { href: "/seo-for-contractors-enid", label: "Enid SEO for contractors" },
              { href: "/blog", label: "Articles by trade and city" },
            ].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="flex h-full items-center rounded-xl border border-line bg-card/60 px-4 py-3 text-[0.9rem] font-medium text-ink transition-colors hover:border-sage/40 hover:bg-[#1a2c22]"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-t border-line/60">
        <div className="wrap">
          <div className="grid gap-6 rounded-3xl border border-line bg-card/60 p-7 sm:p-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
            <div>
              <h2 className="h2 max-w-xl text-balance">All eight. $297 a month.</h2>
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
