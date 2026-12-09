import { Check, Info, Sparkles } from "lucide-react";
import { planIncludes, site } from "@/lib/content";
import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/booking/Booking";

export function PriceCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-[1.8rem] border border-emerald/30 bg-[#12241a] p-1.5 shadow-panel">
      <div className="pointer-events-none absolute inset-0 surface-sheen" />
      <div className="relative rounded-[1.5rem] border border-line/80 bg-[#0f1e16] p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage">
            The Renov Reach Plan
          </p>
          <span className="hidden shrink-0 items-center gap-1 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1 text-[0.66rem] font-semibold text-mint sm:inline-flex">
            <Sparkles size={12} /> All-in-one
          </span>
        </div>

        <div className="mt-5 flex flex-wrap items-end gap-x-3 gap-y-1">
          <span className="font-display text-[3.2rem] font-extrabold leading-none tracking-[-0.04em] text-ink">
            ${site.price}
          </span>
          <span className="pb-1 text-[0.95rem] font-medium text-muted">/ month</span>
          <span className="mb-1.5 rounded-full bg-emerald/15 px-3 py-1 text-[0.72rem] font-semibold text-mint">
            $0 setup fee
          </span>
        </div>
        <p className="mt-2 text-[0.9rem] text-muted">Month to month. No contract.</p>

        <div className="my-6 hairline" />

        <ul className="grid gap-2.5 sm:grid-cols-2">
          {planIncludes.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[0.92rem] leading-snug text-ink/90">
              <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald/20 text-mint">
                <Check size={10} strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div className="mt-7">
          <BookButton full />
        </div>

        {!compact && (
          <p className="mt-5 flex items-start gap-2 rounded-xl border border-line/80 bg-white/[0.02] p-3 text-[0.8rem] leading-[1.6] text-muted">
            <Info size={14} className="mt-0.5 shrink-0 text-sage" />
            <span>SMS and calling usage included. No contract. Cancel any time.</span>
          </p>
        )}
      </div>
    </div>
  );
}

export function PricingSection({ id = "pricing" }: { id?: string }) {
  return (
    <section id={id} className="section scroll-mt-24 bg-forest/50">
      <div className="wrap">
        <div className="grid items-start gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <Reveal>
              <span className="eyebrow">The plan</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="h2 mt-4 text-balance">One plan. Everything included.</h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="lead mt-4">
                Design, hosting, SEO, content, automation, forms and CRM. One team, one invoice.
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <dl className="mt-7 space-y-4">
                {[
                  { t: "Included", d: "Website, hosting, SEO, weekly content, text-back, reviews, forms, CRM." },
                  { t: "Not included", d: "Ad spend, paid listings, custom software." },
                  { t: "Billing", d: "One monthly invoice. Month to month, cancel any time." },
                ].map((row) => (
                  <div key={row.t} className="border-l border-emerald/30 pl-4">
                    <dt className="text-[0.9rem] font-semibold text-ink">{row.t}</dt>
                    <dd className="mt-0.5 text-[0.9rem] leading-[1.6] text-muted">{row.d}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.16}>
            <PriceCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
