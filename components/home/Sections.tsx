import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import { steps } from "@/lib/content";
import clsx from "clsx";

export function ValueProp() {
  const pillars = [
    {
      title: "Get found",
      body: "A website and Google profile customers can find.",
      icon: "map-pin",
    },
    {
      title: "Capture interest",
      body: "Quote forms and automatic text-back for missed calls.",
      icon: "phone-missed",
    },
    {
      title: "Follow up",
      body: "One inbox for every lead and message.",
      icon: "inbox",
    },
  ];

  return (
    <section className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div>
            <SectionHeading
              eyebrow="The system"
              title="Found, captured, followed up."
              body="Each part works alone. Together, they stop leads from falling out."
            />
            <Reveal delay={0.16}>
              <Link href="/services" className="link-arrow mt-6">
                See all eight services <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>

          <div className="space-y-3">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="group flex items-start gap-4 rounded-2xl border border-line bg-card/70 p-5 transition-colors duration-300 hover:border-sage/35 hover:bg-[#1a2c22]">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-emerald/10 text-emerald">
                    <Icon name={p.icon} size={18} />
                  </span>
                  <div>
                    <h3 className="text-[1.02rem] font-semibold text-ink">{p.title}</h3>
                    <p className="mt-1 text-[0.95rem] leading-[1.6] text-muted">{p.body}</p>
                  </div>
                  <span className="ml-auto hidden text-[0.72rem] font-semibold text-sage sm:block">
                    0{i + 1}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section className="section" id="how-it-works">
      <div className="wrap">
        <SectionHeading eyebrow="How it works" title="Four steps. Then it runs." />

        <div className="mt-10 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.number} delay={i * 0.08}>
              <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-card/60 p-5">
                <span
                  aria-hidden
                  className="absolute -right-2 -top-5 font-display text-[4.5rem] font-extrabold leading-none text-white/[0.035]"
                >
                  {s.number}
                </span>
                <div className="relative">
                  <span className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-sage">
                    Step {s.number}
                  </span>
                  <h3 className="mt-2 text-[1.05rem] font-semibold text-ink">{s.title}</h3>
                  <p className="mt-1 text-[0.92rem] leading-[1.6] text-muted">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8 flex items-start gap-3 rounded-2xl border border-line bg-white/[0.02] p-5">
            <Check size={16} className="mt-1 shrink-0 text-emerald" strokeWidth={3} />
            <p className="text-[0.95rem] leading-[1.6] text-muted">
              Most sites are ready for review two to three weeks after we get your details.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="relative overflow-hidden border-t border-line bg-[#0a1410]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[24rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald/10 blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.1] panel-grid" />
      </div>
      <div className="wrap relative py-16 text-center sm:py-20">
        <Reveal>
          <h2 className="h2 mx-auto max-w-xl text-balance">
            Ready to Grow Your Business?
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="lead mx-auto mt-3 max-w-md">
            A free 15-minute call. No contract, no pitch deck.
          </p>
        </Reveal>
        <Reveal delay={0.16}>
          <div className="mt-7 flex justify-center">
            <BookButton />
          </div>
        </Reveal>
        <Reveal delay={0.24}>
          <p className="mt-4 text-[0.8rem] text-muted">
            Or email{" "}
            <a href="mailto:contact@renovreach.com" className="text-sage hover:text-mint">
              contact@renovreach.com
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function ProblemSection() {
  const problems = [
    {
      title: "Your website looks older than your work",
      body: "Slow pages and a single “Services” page make a good business look small.",
    },
    {
      title: "The phone rings while your hands are full",
      body: "A missed call is a customer calling the next name on the list.",
    },
    {
      title: "Leads live in five places",
      body: "Texts, DMs, forms and voicemails are spread across apps nobody checks twice.",
    },
    {
      title: "Happy customers never leave a review",
      body: "They mean to. Nobody asks at the right moment, so the profile stays thin.",
    },
  ];

  return (
    <section className="section border-y border-line/60 bg-base2/50">
      <div className="wrap">
        <SectionHeading
          eyebrow="The problem"
          title="Good businesses lose work to worse websites."
          body="The work is not the problem. The digital side is."
        />
        <div className="mt-9 grid gap-3 sm:grid-cols-2">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={(i % 2) * 0.08}>
              <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-card/50 p-5">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-[0.7rem] font-semibold text-sage">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[1rem] font-semibold text-ink">{p.title}</h3>
                  <p className="mt-1 text-[0.92rem] leading-[1.6] text-muted">{p.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CrmInboxSection() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHeading
          eyebrow="Two different tools"
          title="The inbox and the CRM are not the same thing."
          body="One holds conversations. The other holds the record of each lead. You get both."
        />
        <div className="mt-9 grid gap-4 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-card/60 p-6">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">
                All-in-one inbox
              </span>
              <h3 className="mt-2 text-[1.15rem] font-semibold text-ink">
                Where conversations arrive
              </h3>
              <p className="mt-2 text-[0.93rem] leading-[1.6] text-muted">
                Facebook and Instagram messages, texts and missed-call replies land in one thread
                list. You read and answer from your phone or a laptop, not four apps.
              </p>
              <ul className="mt-4 grid gap-2">
                {["Facebook and Instagram DMs", "Texts and missed calls", "One thread list"].map(
                  (item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.88rem] text-muted">
                      <Check size={12} className="mt-1 shrink-0 text-emerald" strokeWidth={3} />
                      {item}
                    </li>
                  )
                )}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl border border-emerald/25 bg-[#0f1e16] p-6">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">
                CRM and lead management
              </span>
              <h3 className="mt-2 text-[1.15rem] font-semibold text-ink">
                Where the lead is tracked
              </h3>
              <p className="mt-2 text-[0.93rem] leading-[1.6] text-muted">
                Each customer becomes one record with the source, the job, the estimate and a stage
                such as new, quoted or won. It answers the question the inbox cannot: who still
                needs a call back?
              </p>
              <ul className="mt-4 grid gap-2">
                {["Lead records and history", "Pipeline stages", "Quote follow-up"].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.88rem] text-muted">
                    <Check size={12} className="mt-1 shrink-0 text-emerald" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CoverageSection() {
  return (
    <section className="section border-t border-line/60 bg-base2/40">
      <div className="wrap">
        <SectionHeading
          eyebrow="Where we work"
          title="Remote service, nationwide."
          body="We work with contractors across the United States. These pages cover the trades and the cities owners ask about most."
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <Reveal>
            <div>
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">
                By trade
              </h3>
              <ul className="mt-3 grid gap-2">
                {[
                  { href: "/contractor-seo", label: "Contractor SEO" },
                  { href: "/website-design-for-contractors", label: "Website design for contractors" },
                  { href: "/plumber-marketing", label: "Plumber marketing" },
                  { href: "/hvac-marketing", label: "HVAC marketing" },
                  { href: "/electrician-marketing", label: "Electrician marketing" },
                  { href: "/roofing-company-marketing", label: "Roofing company marketing" },
                  { href: "/local-seo-services", label: "Local SEO services" },
                  { href: "/home-service-business-marketing", label: "Home service marketing" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="flex items-center justify-between gap-2 text-[0.9rem] text-muted transition-colors hover:text-ink"
                    >
                      {l.label}
                      <ArrowRight size={13} className="shrink-0 text-sage" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div>
              <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">
                By city
              </h3>
              <ul className="mt-3 grid gap-2">
                {[
                  { href: "/seo-for-contractors-indianapolis", label: "Indianapolis, Indiana" },
                  { href: "/seo-for-contractors-laredo", label: "Laredo, Texas" },
                  { href: "/seo-for-contractors-el-paso", label: "El Paso, Texas" },
                  { href: "/seo-for-contractors-corpus-christi", label: "Corpus Christi, Texas" },
                  { href: "/seo-for-contractors-enid", label: "Enid, Oklahoma" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="flex items-center justify-between gap-2 text-[0.9rem] text-muted transition-colors hover:text-ink"
                    >
                      {l.label}
                      <ArrowRight size={13} className="shrink-0 text-sage" />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-xl border border-dashed border-line p-3.5 text-[0.8rem] leading-[1.6] text-muted">
                Renov Reach is a remote provider. We do not have local offices in these cities.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function StatsStrip() {
  return (
    <div className="border-y border-line/70 bg-base2/60">
      <div className="wrap grid gap-5 py-6 sm:grid-cols-3">
        {[
          { k: "$297", u: "/mo", d: "Website, SEO, and follow-up. Edits and support included." },
          { k: "8", u: "services", d: "Website, local SEO, weekly blogs, text-back, reviews, forms, inbox and CRM." },
          { k: "$0", u: "setup", d: "Month-to-month. Cancel anytime." },
        ].map((item, i) => (
          <Reveal key={item.u} delay={i * 0.08}>
            <div className={clsx("sm:px-6", i > 0 && "sm:border-l sm:border-line/70")}>
              <p className="flex items-baseline gap-1.5 font-display text-[1.6rem] font-bold tracking-[-0.03em] text-ink">
                {item.k}
                <span className="text-[0.85rem] font-medium tracking-normal text-muted">{item.u}</span>
              </p>
              <p className="mt-1 text-[0.8rem] leading-[1.5] text-muted">{item.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
