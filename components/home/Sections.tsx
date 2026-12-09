import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import { problems, services, steps } from "@/lib/content";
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
                  <span className="ml-auto hidden text-[0.72rem] font-semibold text-line sm:block">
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

export function Problems() {
  return (
    <section className="section border-y border-line/60 bg-base2/60">
      <div className="wrap">
        <SectionHeading
          align="center"
          eyebrow="Where leads leak"
          title="Six quiet ways to lose jobs."
          className="max-w-3xl"
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {problems.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 0.08}>
              <div className="group h-full rounded-2xl border border-line bg-card/60 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sage/35 hover:bg-[#1a2c22]">
                <div className="flex items-start justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white/[0.03] text-sage transition-colors group-hover:text-emerald">
                    <Icon name={p.icon} size={16} />
                  </span>
                  <span className="text-[0.66rem] font-semibold tracking-[0.14em] text-line">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-[1rem] font-semibold text-ink">{p.title}</h3>
                <p className="mt-1 text-[0.92rem] leading-[1.6] text-muted">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicesOverview() {
  return (
    <section id="services" className="section scroll-mt-24">
      <div className="wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Eight services. One plan."
            className="max-w-xl"
          />
          <Reveal delay={0.1}>
            <BookButton variant="ghost" size="sm" />
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.08}>
              <Link
                href={`/services#${s.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-card/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-sage/35 hover:bg-[#1a2c22]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-emerald/10 text-emerald">
                  <Icon name={s.icon} size={17} />
                </span>
                <h3 className="mt-4 text-[1rem] font-semibold leading-snug text-ink">
                  {s.navTitle}
                </h3>
                <p className="mt-1.5 flex-1 text-[0.92rem] leading-[1.6] text-muted">
                  {s.short}
                </p>
                <ArrowRight
                  size={14}
                  className="mt-4 text-sage transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          ))}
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
            Ready to stop losing calls?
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
          <p className="mt-4 text-[0.8rem] text-muted/80">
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

export function StatsStrip() {
  return (
    <div className="border-y border-line/70 bg-base2/60">
      <div className="wrap grid gap-5 py-6 sm:grid-cols-3">
        {[
          { k: "$347", u: "/mo", d: "Website, SEO, and follow-up. Edits and support included." },
          { k: "7", u: "tools", d: "SEO, weekly blogs, text back, reviews, quotes, one inbox, and CRM." },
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
