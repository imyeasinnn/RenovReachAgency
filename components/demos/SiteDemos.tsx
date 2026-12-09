"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CircleDot,
  Clock,
  FileText,
  Globe,
  Image as ImageIcon,
  MapPin,
  MousePointer2,
  Search,
  Sparkles,
  Star,
  ThumbsUp,
  Upload,
  Wrench,
} from "lucide-react";
import clsx from "clsx";
import { useCycle, useOnScreen } from "@/components/ui/Reveal";
import { DemoStatus } from "@/components/ui/DemoFrame";

export function WebsiteDemo() {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const step = useCycle(4, 2200, inView);

  return (
    <div ref={ref} className="relative">
      <div className="overflow-hidden rounded-2xl border border-line bg-[#0d1712]">
        <div className="flex items-center gap-2 border-b border-line/80 bg-[#0a120e] px-3 py-2">
          <span className="flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#33513f]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#33513f]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#33513f]" />
          </span>
          <div className="mx-auto flex w-full max-w-[16rem] items-center gap-1.5 rounded-md border border-line/80 bg-white/[0.03] px-2 py-1">
            <Globe size={9} className="text-sage" />
            <span className="text-[0.55rem] text-muted">yourbusiness.com</span>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="space-y-2.5 p-3.5 sm:p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-4 w-4 rounded bg-emerald/80" />
                <span className="h-1.5 w-10 rounded bg-white/20" />
              </div>
              <div className="hidden gap-2 sm:flex">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-1.5 w-6 rounded bg-white/10" />
                ))}
              </div>
              <motion.span
                animate={{ scale: step === 2 ? [1, 1.06, 1] : 1 }}
                className="rounded-full bg-emerald px-2 py-1 text-[0.5rem] font-bold text-[#04170e]"
              >
                Get a quote
              </motion.span>
            </div>

            <div className="grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
              <div className="space-y-2 pt-1">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: step >= 0 ? 1 : 0, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="inline-block rounded-full border border-line px-1.5 py-0.5 text-[0.42rem] uppercase tracking-[0.1em] text-sage">
                    Local service experts
                  </span>
                  <p className="mt-1.5 font-display text-[0.92rem] font-extrabold leading-tight text-ink sm:text-[1.1rem]">
                    Reliable work, done right the first time.
                  </p>
                  <p className="mt-1 text-[0.5rem] leading-snug text-muted">
                    Serving local homeowners with clear pricing, tidy job sites and a team that
                    answers when you need them.
                  </p>
                </motion.div>
                <div className="flex gap-1.5 pt-0.5">
                  <span className="rounded-full bg-emerald px-2 py-1 text-[0.46rem] font-bold text-[#04170e]">
                    Request a quote
                  </span>
                  <span className="rounded-full border border-line px-2 py-1 text-[0.46rem] font-medium text-ink">
                    Call now
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 pt-1">
                  {["Upfront pricing", "Licensed team", "Local reviews"].map((t, i) => (
                    <motion.div
                      key={t}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: step >= 1 ? 1 : 0.25 }}
                      transition={{ delay: i * 0.1 }}
                      className="rounded-md border border-line/70 bg-white/[0.02] p-1.5"
                    >
                      <Check size={9} className="text-emerald" />
                      <p className="mt-1 text-[0.42rem] leading-tight text-muted">{t}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: step >= 0 ? 1 : 0, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative min-h-[6.5rem] overflow-hidden rounded-lg border border-line bg-[linear-gradient(150deg,#1c3b2b,#0d1712)]"
              >
                <div className="absolute inset-0 panel-grid opacity-30" />
                <div className="absolute bottom-2 left-2 right-2 rounded-md border border-line bg-[#0a120e]/85 p-2 backdrop-blur">
                  <div className="flex items-center gap-1.5">
                    <BadgeCheck size={10} className="text-emerald" />
                    <span className="text-[0.45rem] font-semibold text-ink">
                      Serving your area
                    </span>
                  </div>
                  <div className="mt-1 h-1 w-3/4 rounded bg-white/10" />
                </div>
              </motion.div>
            </div>

            <div className="grid grid-cols-3 gap-1.5 border-t border-line/70 pt-2.5">
              {["Repairs", "Installations", "Maintenance"].map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: step >= 1 ? 1 : 0.3, y: 0 }}
                  transition={{ delay: i * 0.12 }}
                  className="rounded-md border border-line/60 bg-white/[0.02] p-1.5"
                >
                  <Wrench size={9} className="text-sage" />
                  <p className="mt-1 text-[0.44rem] font-semibold text-ink">{s}</p>
                  <div className="mt-1 h-0.5 w-full rounded bg-white/10" />
                </motion.div>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {step >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-x-3 bottom-3 rounded-xl border border-emerald/35 bg-[#0b1510]/95 p-3 shadow-panel backdrop-blur sm:inset-x-auto sm:right-3 sm:w-[62%]"
              >
                <p className="flex items-center gap-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-mint">
                  <FileText size={10} /> Quote request
                </p>
                <div className="mt-2 space-y-1.5">
                  <div className="rounded border border-line bg-white/[0.03] px-2 py-1 text-[0.5rem] text-muted">
                    Name · Sample customer
                  </div>
                  <div className="rounded border border-line bg-white/[0.03] px-2 py-1 text-[0.5rem] text-muted">
                    Service · Water heater replacement
                  </div>
                  <div className="flex items-center justify-between rounded bg-emerald px-2 py-1 text-[0.5rem] font-bold text-[#04170e]">
                    Send request <ArrowRight size={9} />
                  </div>
                </div>
                <p className="mt-1.5 text-[0.42rem] text-muted/70">
                  Mobile-first, click-to-call, no app required
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : 18 }}
        transition={{ duration: 0.5 }}
        className="absolute -bottom-6 right-1 hidden w-[7.5rem] rounded-[1.1rem] border border-line bg-[#0a120e] p-1.5 shadow-panel sm:block"
      >
        <div className="rounded-[0.75rem] border border-line/70 bg-[#0d1712] p-2">
          <div className="mx-auto mb-1.5 h-0.5 w-6 rounded bg-white/15" />
          <div className="h-3 w-3 rounded bg-emerald/80" />
          <div className="mt-1.5 space-y-1">
            <div className="h-1 w-full rounded bg-white/20" />
            <div className="h-1 w-3/4 rounded bg-white/10" />
          </div>
          <div className="mt-2 rounded bg-emerald py-0.5 text-center text-[0.36rem] font-bold text-[#04170e]">
            Get a quote
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-1">
            <div className="h-4 rounded bg-white/5" />
            <div className="h-4 rounded bg-white/5" />
          </div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          x: step === 2 ? 120 : step >= 3 ? 150 : 20,
          y: step === 2 ? 78 : step >= 3 ? 92 : 30,
          opacity: step >= 1 && step <= 3 ? 1 : 0,
        }}
        transition={{ duration: 0.9, ease: [0.16, 0.8, 0.3, 1] }}
        className="pointer-events-none absolute left-0 top-0 hidden text-mint sm:block"
      >
        <MousePointer2 size={15} fill="currentColor" />
      </motion.div>
    </div>
  );
}

export function SeoDemo() {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const step = useCycle(4, 2400, inView);
  const query = "emergency plumber near me";

  return (
    <div ref={ref} className="space-y-3">
      <div className="flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-3 py-2">
        <Search size={13} className="shrink-0 text-sage" />
        <span className="text-[0.72rem] text-ink">
          {query.slice(0, Math.min(query.length, step === 0 ? 8 : query.length))}
          {step === 0 && <span className="ml-0.5 inline-block h-3 w-px bg-mint" />}
        </span>
        <span className="ml-auto hidden rounded border border-line px-1 py-0.5 text-[0.45rem] text-muted sm:block">
          Enter
        </span>
      </div>

      {step < 1 ? (
        <div className="space-y-2 py-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-1.5 rounded-lg border border-line/50 p-2.5">
              <div className="h-1.5 w-1/3 rounded bg-white/10" />
              <div className="h-1 w-2/3 rounded bg-white/5" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            <MapPin size={10} className="text-emerald" />
            <span className="text-[0.5rem] uppercase tracking-[0.12em] text-sage">
              Illustrative local results
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl border border-emerald/40 bg-emerald/[0.06] p-3"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[0.78rem] font-semibold text-ink">Your Business</p>
                <p className="mt-0.5 flex items-center gap-1 text-[0.52rem] text-muted">
                  <Star size={8} className="text-mint" fill="currentColor" strokeWidth={0} />
                  Local service · Your service area
                </p>
              </div>
              <DemoStatus>
                <BadgeCheck size={9} /> Profile complete
              </DemoStatus>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              {[
                "Services listed",
                "Hours updated",
                "Service areas added",
                "Photos uploaded",
                "Description optimized",
                "Quote button linked",
              ].map((item, i) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -4 }}
                  animate={{ opacity: step >= 2 + (i % 2) ? 1 : 0.3, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-1 text-[0.54rem] text-muted"
                >
                  <Check size={9} className="shrink-0 text-emerald" />
                  {item}
                </motion.div>
              ))}
            </div>

            <div className="mt-3 flex gap-1.5">
              <span className="rounded-full bg-emerald px-2 py-0.5 text-[0.48rem] font-bold text-[#04170e]">
                Call
              </span>
              <span className="rounded-full border border-line px-2 py-0.5 text-[0.48rem] text-ink">
                Directions
              </span>
              <span className="rounded-full border border-line px-2 py-0.5 text-[0.48rem] text-ink">
                Website
              </span>
            </div>
          </motion.div>

          {[1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="rounded-lg border border-line/50 p-2.5"
            >
              <div className="h-1.5 w-1/3 rounded bg-white/10" />
              <div className="mt-1.5 h-1 w-2/3 rounded bg-white/5" />
            </motion.div>
          ))}
        </div>
      )}
      <p className="text-[0.6rem] leading-relaxed text-muted/70">
        Illustrative search example only — not actual Google results. No ranking position is
        promised or implied.
      </p>
    </div>
  );
}

const blogStages = [
  { label: "Keyword research", icon: Search },
  { label: "Article creation", icon: FileText },
  { label: "SEO optimization", icon: Sparkles },
  { label: "Publishing", icon: Upload },
  { label: "Social sharing", icon: ThumbsUp },
];

export function BlogDemo() {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const step = useCycle(5, 2100, inView);

  return (
    <div ref={ref} className="space-y-3.5">
      <div className="flex flex-wrap gap-1">
        {blogStages.map((s, i) => (
          <div key={s.label} className="flex items-center gap-1">
            <span
              className={clsx(
                "flex items-center gap-1 rounded-lg border px-2 py-1 text-[0.56rem] font-medium transition-all duration-500",
                step >= i
                  ? "border-emerald/40 bg-emerald/10 text-mint"
                  : "border-line bg-white/[0.02] text-muted/60"
              )}
            >
              <s.icon size={9} />
              {s.label}
            </span>
            {i < blogStages.length - 1 && (
              <ArrowRight
                size={9}
                className={step > i ? "text-emerald" : "text-line"}
              />
            )}
          </div>
        ))}
      </div>

      <div className="overflow-hidden rounded-xl border border-line bg-[#0d1712]">
        <div className="flex items-center justify-between border-b border-line/70 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <CircleDot size={9} className="text-emerald" />
            <span className="text-[0.52rem] text-muted">Draft preview</span>
          </div>
          <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[0.45rem] uppercase tracking-[0.08em] text-sage">
            {step >= 3 ? "Published" : "In progress"}
          </span>
        </div>
        <div className="p-3">
          <div className="flex items-center gap-1.5">
            <span className="rounded bg-emerald/12 px-1.5 py-0.5 text-[0.45rem] font-semibold uppercase text-mint">
              Maintenance
            </span>
            <span className="text-[0.45rem] text-muted">6 min read</span>
          </div>
          <motion.h4
            initial={{ opacity: 0 }}
            animate={{ opacity: step >= 1 ? 1 : 0.4 }}
            className="mt-1.5 font-display text-[0.82rem] font-bold leading-snug text-ink"
          >
            How to Spot a Hidden Water Leak Before It Costs You
          </motion.h4>
          <div className="mt-2 space-y-1">
            {[
              "w-full",
              "w-[94%]",
              "w-[88%]",
              step >= 2 ? "w-[92%]" : "w-[62%]",
              step >= 2 ? "w-[76%]" : "w-[46%]",
            ].map((w, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: step >= 1 ? 0.6 : 0.18 }}
                transition={{ delay: i * 0.05 }}
                className={clsx("h-1 rounded bg-white/25", w)}
              />
            ))}
          </div>
          <div className="mt-2.5 flex items-center gap-1.5 border-t border-line/60 pt-2">
            <span className="flex items-center gap-1 rounded border border-line px-1.5 py-0.5 text-[0.45rem] text-muted">
              <ImageIcon size={8} /> Job photo
            </span>
            <span className="flex items-center gap-1 rounded border border-line px-1.5 py-0.5 text-[0.45rem] text-muted">
              <Clock size={8} /> Weekly
            </span>
            <span className="ml-auto text-[0.45rem] text-sage">Internal links: 2</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {["Titles optimized", "Headings structured", "Captions written"].map((t, i) => (
          <motion.div
            key={t}
            animate={{ opacity: step >= 2 + i ? 1 : 0.35 }}
            className="rounded-lg border border-line/60 bg-white/[0.02] p-2"
          >
            <Check size={9} className="text-emerald" />
            <p className="mt-1 text-[0.48rem] leading-tight text-muted">{t}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function QuoteDemo() {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const step = useCycle(4, 2300, inView);

  return (
    <div ref={ref} className="grid gap-3 sm:grid-cols-[1.1fr_0.9fr]">
      <div className="rounded-2xl border border-line bg-[#0d1712] p-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[0.62rem] font-semibold text-ink">Request a quote</p>
          <span className="text-[0.48rem] text-muted">Step 1 of 1</span>
        </div>
        <div className="mt-2.5 space-y-2">
          <div>
            <p className="mb-1 text-[0.45rem] uppercase tracking-[0.1em] text-sage">Full name</p>
            <div className="flex h-7 items-center rounded border border-line bg-white/[0.03] px-2 text-[0.55rem] text-ink">
              {step >= 1 ? (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  Sample Customer
                </motion.span>
              ) : (
                <span className="text-muted/50">Enter your name</span>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <p className="mb-1 text-[0.45rem] uppercase tracking-[0.1em] text-sage">Phone</p>
              <div className="flex h-7 items-center rounded border border-line bg-white/[0.03] px-2 text-[0.55rem] text-ink">
                {step >= 2 ? "+1 (555) 010-2020" : <span className="text-muted/50">—</span>}
              </div>
            </div>
            <div>
              <p className="mb-1 text-[0.45rem] uppercase tracking-[0.1em] text-sage">Service</p>
              <div className="flex h-7 items-center justify-between rounded border border-line bg-white/[0.03] px-2 text-[0.55rem] text-ink">
                {step >= 2 ? "Bathroom remodel" : <span className="text-muted/50">Select</span>}
              </div>
            </div>
          </div>
          <div>
            <p className="mb-1 text-[0.45rem] uppercase tracking-[0.1em] text-sage">
              Job details
            </p>
            <div className="h-12 rounded border border-line bg-white/[0.03] p-1.5 text-[0.52rem] leading-snug text-muted">
              {step >= 3 ? "Full bathroom update, roughly 8x5 ft. Looking for a quote this week." : ""}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 rounded border border-dashed border-line px-2 py-1 text-[0.48rem] text-muted">
              <ImageIcon size={8} /> Add photos
            </span>
            <motion.span
              animate={{ scale: step >= 3 ? [1, 1.05, 1] : 1 }}
              className="ml-auto rounded bg-emerald px-2.5 py-1 text-[0.52rem] font-bold text-[#04170e]"
            >
              {step >= 3 ? "Submitting…" : "Send request"}
            </motion.span>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        <div className="rounded-2xl border border-line bg-[#0d1712] p-3">
          <p className="text-[0.55rem] uppercase tracking-[0.12em] text-sage">Lead pipeline</p>
          <AnimatePresence mode="wait">
            {step < 3 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="mt-2 space-y-1.5"
              >
                <div className="h-6 rounded border border-dashed border-line/70" />
                <div className="h-6 rounded border border-dashed border-line/70" />
              </motion.div>
            ) : (
              <motion.div
                key="lead"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 rounded-lg border border-emerald/40 bg-emerald/10 p-2.5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[0.62rem] font-semibold text-ink">Sample Customer</p>
                  <span className="rounded-full bg-emerald/20 px-1.5 py-0.5 text-[0.44rem] font-semibold text-mint">
                    NEW
                  </span>
                </div>
                <p className="mt-1 text-[0.52rem] text-muted">Bathroom remodel · quote requested</p>
                <p className="mt-1 text-[0.5rem] text-mint">+1 (555) 010-2020</p>
                <div className="mt-1.5 flex items-center gap-1 text-[0.46rem] text-sage">
                  <Check size={8} /> Auto follow-up scheduled
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="rounded-2xl border border-line bg-white/[0.02] p-3 text-[0.55rem] leading-relaxed text-muted">
          <p className="mb-1.5 text-[0.5rem] uppercase tracking-[0.12em] text-sage">
            Every submission includes
          </p>
          {["Service requested", "Contact details", "Job description", "Photo attachments where supported"].map(
            (i) => (
              <p key={i} className="flex items-start gap-1 py-0.5">
                <Check size={8} className="mt-[3px] shrink-0 text-emerald" /> {i}
              </p>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export function MaintenanceDemo() {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const step = useCycle(4, 2200, inView);

  const rows = [
    { label: "Website uptime", value: "Monitoring active", icon: Globe },
    { label: "Content edits", value: step >= 1 ? "3 completed this month" : "Queued", icon: FileText },
    { label: "Core updates", value: step >= 2 ? "Up to date" : "Checking", icon: Wrench },
    { label: "Backups & SSL", value: step >= 3 ? "Verified" : "Scheduled", icon: BadgeCheck },
  ];

  return (
    <div ref={ref} className="space-y-3">
      <div className="rounded-2xl border border-line bg-[#0d1712] p-3.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[0.6rem] uppercase tracking-[0.12em] text-sage">
              Site health overview
            </p>
            <p className="mt-1 font-display text-[0.95rem] font-bold text-ink">
              yourbusiness.com
            </p>
          </div>
          <span className="flex items-center gap-1 rounded-full bg-emerald/12 px-2 py-1 text-[0.5rem] font-semibold text-mint">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> Healthy
          </span>
        </div>

        <div className="mt-3 space-y-1.5">
          {rows.map((r, i) => (
            <motion.div
              key={r.label}
              animate={{ opacity: step >= i ? 1 : 0.35 }}
              className="flex items-center gap-2 rounded-lg border border-line/70 bg-white/[0.02] px-2.5 py-2"
            >
              <r.icon size={11} className="text-sage" />
              <p className="flex-1 text-[0.58rem] text-muted">{r.label}</p>
              <p className="text-[0.54rem] font-medium text-ink">{r.value}</p>
              <span
                className={clsx(
                  "grid h-3.5 w-3.5 place-items-center rounded-full",
                  step >= i ? "bg-emerald text-[#04170e]" : "border border-line"
                )}
              >
                {step >= i && <Check size={8} strokeWidth={3} />}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-line bg-white/[0.02] p-2.5">
          <p className="text-[0.5rem] uppercase tracking-[0.1em] text-sage">Monthly changes</p>
          <p className="mt-1 font-display text-[1.1rem] font-bold text-ink">
            {step >= 1 ? "12" : "—"}
          </p>
          <p className="text-[0.48rem] text-muted">content updates handled</p>
        </div>
        <div className="rounded-xl border border-line bg-white/[0.02] p-2.5">
          <p className="text-[0.5rem] uppercase tracking-[0.1em] text-sage">Support</p>
          <p className="mt-1 text-[0.58rem] leading-snug text-ink">One email address</p>
          <p className="text-[0.48rem] text-muted">contact@renovreach.com</p>
        </div>
      </div>
    </div>
  );
}
