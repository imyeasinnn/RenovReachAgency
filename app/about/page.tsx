import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check, Minus } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/home/Sections";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Renov Reach | Contractor Marketing Team",
  description:
    "Renov Reach is a remote team that builds websites, local SEO and lead follow-up for US contractors and home-service businesses. $297 a month, no contract.",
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
                  <span className="text-[0.66rem] font-semibold tracking-[0.16em] text-sage">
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
                      <Minus size={13} className="mt-1 shrink-0 text-sage" />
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
                    <span className="text-[0.66rem] font-semibold text-sage">0{i + 1}</span>
                    <span className="flex-1 text-[0.95rem] font-medium text-ink">{s.navTitle}</span>
                    <ArrowRight size={13} className="text-sage" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section border-t border-line/60 bg-base2/40">
        <div className="wrap grid gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="How the service works"
              title="One team, from first call to monthly report."
              body="No handoffs between a web designer, an SEO agency and a software vendor."
            />
            <Reveal delay={0.12}>
              <ol className="mt-6 space-y-4">
                {[
                  {
                    t: "Week 1: the call and your details",
                    d: "A 15-minute call covers your services, your service area and the leads you want. Then you send photos, hours and license details.",
                  },
                  {
                    t: "Weeks 2 to 3: build and review",
                    d: "We build the site, write the first service pages, set up your Google Business Profile and connect your business number.",
                  },
                  {
                    t: "Launch: calls, forms and texts go live",
                    d: "Quote forms, click-to-call, text-back and the CRM are connected and tested. You see the inbox before customers do.",
                  },
                  {
                    t: "Every month after: content and upkeep",
                    d: "Weekly blog posts, profile work, edits, review requests and a short report of what changed.",
                  },
                ].map((step, i) => (
                  <li key={step.t} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-emerald/40 bg-emerald/10 text-[0.7rem] font-semibold text-mint">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[0.95rem] font-semibold text-ink">{step.t}</p>
                      <p className="mt-0.5 text-[0.9rem] leading-[1.6] text-muted">{step.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="Why one plan"
              title="Simple by design."
              body="One invoice. One place to look. No upsell at every step."
            />
            <div className="mt-6 space-y-3">
              {[
                {
                  t: "The parts only work together",
                  d: "A website without local SEO is invisible. A phone number without text-back loses half its calls. We own the whole chain, so nobody points at another vendor.",
                },
                {
                  t: "No setup fee, no contract",
                  d: "You pay $297 a month and you can cancel before your next billing date. We do not need a year of your money to build a small contractor site.",
                },
                {
                  t: "What you can expect",
                  d: "A reply within one business day, edits without a change order, a working site, and a plain account of what we did each month. No promised rankings.",
                },
                {
                  t: "What we do not have",
                  d: "We are a small remote team. We do not publish customer names or reviews until a client agrees in writing, so this page shows no logos or testimonials that we cannot prove.",
                },
              ].map((item, i) => (
                <Reveal key={item.t} delay={i * 0.06}>
                  <div className="rounded-2xl border border-line bg-card/60 p-5">
                    <h3 className="text-[0.98rem] font-semibold text-ink">{item.t}</h3>
                    <p className="mt-1 text-[0.9rem] leading-[1.6] text-muted">{item.d}</p>
                  </div>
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
