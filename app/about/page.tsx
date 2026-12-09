import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/home/Sections";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Renov Reach is a digital growth partner for contractors and local service businesses. One team for website, visibility, follow-up and reviews.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "One system, not six vendors",
    body: "The website, phone and inbox hand off to each other.",
  },
  {
    title: "Plain language",
    body: "You should know what you pay for.",
  },
  {
    title: "Honest about limits",
    body: "No promised rankings or purchased reviews.",
  },
  {
    title: "Built for the job site",
    body: "Every workflow assumes you are not at a desk.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Renov Reach"
        title="Built for the trades, not the boardroom."
        body="Good local businesses lose work to worse competitors with better websites."
      />

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Our job"
              title="Make the digital side stop being a liability."
              body="Most owners are excellent at the work. The gap is everything around it."
            />
            <Reveal delay={0.2}>
              <p className="mt-4 text-[0.95rem] leading-[1.6] text-muted">
                We build the site, make it findable, connect the phone and forms, and make the
                follow-up automatic.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-b from-[#122219] to-[#0b1410] p-7">
              <div className="pointer-events-none absolute inset-0 opacity-25 panel-grid" />
              <div className="relative">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage">
                  What that means
                </p>
                <ul className="mt-4 space-y-3">
                  {[
                    "A site that looks like your business",
                    "Listings built on accurate details",
                    "Automation that catches missed calls",
                    "One dashboard, not five tabs",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.95rem] text-muted">
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald/20 text-mint">
                        <Check size={10} strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section border-y border-line/60 bg-base2/50">
        <div className="wrap">
          <SectionHeading eyebrow="How we work" title="Four principles." />
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-card/60 p-5">
                  <span className="text-[0.66rem] font-semibold tracking-[0.16em] text-line">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 text-[1.02rem] font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-[0.95rem] leading-[1.6] text-muted">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading eyebrow="Who we help" title="Businesses that live on inbound calls." />
            <Reveal delay={0.12}>
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  "Plumbing",
                  "Electrical",
                  "HVAC",
                  "Roofing",
                  "Remodeling",
                  "Landscaping",
                  "Cleaning",
                  "Pest control",
                  "Painting",
                ].map((trade) => (
                  <span key={trade} className="chip">
                    {trade}
                  </span>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-6 rounded-2xl border border-line bg-card/50 p-5">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">
                  Not a fit
                </p>
                <ul className="mt-2.5 space-y-2">
                  {[
                    "National brands",
                    "One-off websites with no management",
                    "Anyone wanting guaranteed rankings",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.92rem] text-muted">
                      <Minus size={13} className="mt-1 shrink-0 text-sage/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading eyebrow="What we manage" title="The whole digital surface." />
            <div className="mt-5 divide-y divide-line/70 overflow-hidden rounded-2xl border border-line bg-card/40">
              {services.map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.04}>
                  <Link
                    href={`/services#${s.slug}`}
                    className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-white/[0.03]"
                  >
                    <span className="text-[0.66rem] font-semibold text-line">0{i + 1}</span>
                    <span className="flex-1 text-[0.95rem] font-medium text-ink">{s.navTitle}</span>
                    <ArrowRight size={13} className="text-sage" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
