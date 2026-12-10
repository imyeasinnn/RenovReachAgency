"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Bell,
  Check,
  CheckCheck,
  ChevronRight,
  Inbox,
  MessageSquare,
  PhoneMissed,
  Star,
  UserRound,
} from "lucide-react";
import clsx from "clsx";
import { useCycle, useOnScreen } from "@/components/ui/Reveal";
import { DemoStatus } from "@/components/ui/DemoFrame";
import { DEMO_EASE, DemoFade, DemoHead, ResultLine, useStory } from "@/components/demos/demoKit";

function PhoneShell({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="mx-auto w-full max-w-[17rem] rounded-[2rem] border border-line bg-[#0a120e] p-2 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between px-3 py-1.5 text-[0.55rem] font-medium text-muted/80">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald" />
          {label}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-[1.6rem] border border-line/70 bg-[#0d1712]">
        <div className="mx-auto mt-1.5 h-1 w-14 rounded-full bg-white/10" />
        {children}
      </div>
    </div>
  );
}

function Bubble({
  from,
  children,
  time,
  delay = 0,
}: {
  from: "in" | "out";
  children: React.ReactNode;
  time: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, delay }}
      className={clsx("flex", from === "out" ? "justify-end" : "justify-start")}
    >
      <div
        className={clsx(
          "max-w-[85%] rounded-2xl px-3 py-2 text-[0.68rem] leading-snug",
          from === "out"
            ? "rounded-br-md bg-emerald/90 text-[#04170e]"
            : "rounded-bl-md border border-line bg-white/[0.06] text-ink/90"
        )}
      >
        {children}
        <span
          className={clsx(
            "mt-1 flex items-center justify-end gap-1 text-[0.5rem]",
            from === "out" ? "text-[#04170e]/60" : "text-muted/60"
          )}
        >
          {time}
          {from === "out" && <CheckCheck size={9} />}
        </span>
      </div>
    </motion.div>
  );
}

export function MissedCallDemo({ paused = false, speed = 1 }: { paused?: boolean; speed?: number }) {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const step = useCycle(5, 2600, inView, paused, speed);

  return (
    <div ref={ref} className="grid items-start gap-4 sm:grid-cols-[1.05fr_0.95fr]">
      <div className="relative">
        <PhoneShell label="SMS">
          <div className="flex items-center gap-2 border-b border-line/70 px-3 py-2">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald/15 text-emerald">
              <MessageSquare size={13} />
            </span>
            <div>
              <p className="text-[0.68rem] font-semibold text-ink">Renov Reach SMS</p>
              <p className="text-[0.52rem] text-muted">Business number</p>
            </div>
          </div>

          <div className="flex min-h-[15.5rem] flex-col justify-end gap-2 px-3 py-3">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div
                  key="call"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  className="flex flex-col items-center justify-center gap-2 py-6 text-center"
                >
                  <span className="relative grid h-12 w-12 place-items-center rounded-full border border-emerald/40 bg-emerald/15 text-emerald">
                    <UserRound size={20} />
                  </span>
                  <p className="text-[0.62rem] uppercase tracking-[0.12em] text-sage">
                    Incoming call
                  </p>
                  <p className="font-display text-[0.86rem] font-bold text-ink">
                    +1 (555) 010-2020
                  </p>
                  <p className="text-[0.55rem] text-muted">Mobile · sample caller</p>
                  <div className="mt-2 flex gap-5 text-[0.55rem]">
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-red-500/20 text-red-300">
                      <PhoneMissed size={13} />
                    </span>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald/20 text-emerald">
                      <Check size={13} />
                    </span>
                  </div>
                </motion.div>
              )}

              {step >= 1 && (
                <motion.div key="sms" className="space-y-2">
                  <div className="mx-auto w-fit rounded-full bg-white/[0.05] px-2 py-0.5 text-[0.5rem] text-muted">
                    Missed call · 1:24 PM
                  </div>
                  <Bubble from="out" time="1:24 PM">
                    Hi! Sorry we missed your call. What service can we help you with? Let us
                    know what you need and our team will get back to you shortly.
                  </Bubble>
                  {step >= 2 && (
                    <Bubble from="in" time="1:26 PM" delay={0.1}>
                      I need help with a plumbing issue.
                    </Bubble>
                  )}
                  {step >= 3 && (
                    <Bubble from="out" time="1:26 PM" delay={0.1}>
                      Thanks! Can you share your address and whether it&apos;s urgent? We&apos;ll
                      get someone out today.
                    </Bubble>
                  )}
                  {step === 2 && (
                    <div className="flex items-center gap-1 px-1 text-[0.52rem] text-muted">
                      <span className="flex gap-0.5">
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.3, delay: i * 0.15 }}
                            className="h-1 w-1 rounded-full bg-muted"
                          />
                        ))}
                      </span>
                      customer is typing
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div className="border-t border-line/70 px-3 py-2 text-[0.55rem] text-muted/70">
            Automated message · demo data
          </div>
        </PhoneShell>
      </div>

      <div className="space-y-3">
        <div className="rounded-2xl border border-line bg-[#0d1712] p-3">
          <div className="flex items-center justify-between">
            <span className="text-[0.62rem] uppercase tracking-[0.12em] text-sage">
              Call event
            </span>
            <span
              className={clsx(
                "rounded-full px-2 py-0.5 text-[0.55rem] font-semibold",
                step === 0
                  ? "bg-emerald/15 text-mint"
                  : "bg-white/[0.05] text-muted"
              )}
            >
              {step === 0 ? "Ringing" : step === 1 ? "Missed" : "Recovered"}
            </span>
          </div>
          <p className="mt-2 flex items-center gap-2 text-[0.78rem] font-semibold text-ink">
            <PhoneMissed size={14} className="text-sage" />
            +1 (555) 010-2020
          </p>
          <p className="mt-1 text-[0.62rem] text-muted">
            Eligibility rule: business hours · not answered within 4 rings
          </p>
        </div>

        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-emerald/35 bg-emerald/[0.09] p-3"
            >
              <p className="flex items-center gap-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.12em] text-mint">
                <Bell size={11} /> New lead received
              </p>
              <p className="mt-2 text-[0.8rem] font-semibold text-ink">Sample customer</p>
              <p className="text-[0.64rem] text-muted">Plumbing issue · replied by SMS</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                <DemoStatus>Follow-up required</DemoStatus>
                <DemoStatus tone="muted">Source: text-back</DemoStatus>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="rounded-2xl border border-line bg-white/[0.02] p-3">
          <p className="text-[0.6rem] uppercase tracking-[0.12em] text-sage">What happened</p>
          <ul className="mt-2 space-y-1.5 text-[0.66rem] leading-snug text-muted">
            {[
              "Call went unanswered while you were on site",
              "Automatic text was sent within seconds",
              "Reply became a tracked lead with follow-up",
            ].map((line, i) => (
              <li key={line} className="flex items-start gap-1.5">
                <span
                  className={clsx(
                    "mt-[2px] grid h-3 w-3 shrink-0 place-items-center rounded-full text-[0.45rem]",
                    step > i
                      ? "bg-emerald text-[#04170e]"
                      : "border border-line text-transparent"
                  )}
                >
                  <Check size={7} strokeWidth={3} />
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function ReviewDemo({ paused = false, speed = 1 }: { paused?: boolean; speed?: number }) {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const step = useCycle(4, 2300, inView, paused, speed);
  const stages = ["Job completed", "Request sent", "Link opened", "Feedback left"];

  return (
    <div ref={ref} className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {stages.map((s, i) => (
          <div key={s} className="flex items-center gap-1.5">
            <span
              className={clsx(
                "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6rem] font-medium transition-colors duration-500",
                step >= i
                  ? "border-emerald/40 bg-emerald/10 text-mint"
                  : "border-line bg-white/[0.02] text-muted/70"
              )}
            >
              <span
                className={clsx(
                  "grid h-3.5 w-3.5 place-items-center rounded-full text-[0.45rem]",
                  step >= i ? "bg-emerald text-[#04170e]" : "border border-line"
                )}
              >
                {step >= i ? <Check size={8} strokeWidth={3} /> : i + 1}
              </span>
              {s}
            </span>
            {i < stages.length - 1 && (
              <ChevronRight
                size={11}
                className={step > i ? "text-emerald" : "text-line"}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-[#0d1712] p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[0.6rem] uppercase tracking-[0.12em] text-sage">
              Job record
            </span>
            <span className="rounded-full bg-emerald/12 px-2 py-0.5 text-[0.55rem] font-semibold text-mint">
              {step >= 1 ? "Request sent" : "Completed"}
            </span>
          </div>
          <p className="mt-2 text-[0.82rem] font-semibold text-ink">Water heater install</p>
          <p className="text-[0.64rem] text-muted">Sample customer · today, 11:20 AM</p>
          <div className="mt-3 space-y-1.5">
            <div className="flex items-center gap-1.5 text-[0.64rem] text-muted">
              <BadgeCheck size={12} className="text-emerald" /> Work marked complete
            </div>
            <div
              className={clsx(
                "flex items-center gap-1.5 text-[0.64rem] transition-colors",
                step >= 1 ? "text-muted" : "text-muted/40"
              )}
            >
              <MessageSquare size={12} className="text-emerald" /> Review request queued
            </div>
            <div
              className={clsx(
                "flex items-center gap-1.5 text-[0.64rem] transition-colors",
                step >= 2 ? "text-muted" : "text-muted/40"
              )}
            >
              <ArrowRight size={12} className="text-emerald" /> Google review link opened
            </div>
          </div>
        </div>

        <div className="relative min-h-[9.5rem] rounded-2xl border border-line bg-[#0d1712] p-3.5">
          <AnimatePresence mode="wait">
            {step < 2 ? (
              <motion.div
                key="sms"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <p className="text-[0.6rem] uppercase tracking-[0.12em] text-sage">
                  Automated SMS
                </p>
                <div className="mt-2.5 max-w-[95%] rounded-2xl rounded-br-md bg-emerald/90 px-3 py-2 text-[0.68rem] leading-snug text-[#04170e]">
                  Thanks for choosing us today! If you have a moment, would you share your
                  experience on Google? It really helps a small local business.
                  <span className="mt-1 block text-[0.5rem] text-[#04170e]/60">renovreach.link/r</span>
                </div>
                {step === 1 && (
                  <p className="mt-2 flex items-center gap-1 text-[0.55rem] text-muted">
                    <CheckCheck size={10} className="text-emerald" /> Delivered · sample number
                  </p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="review"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                <p className="text-[0.6rem] uppercase tracking-[0.12em] text-sage">
                  Google review page
                </p>
                <p className="mt-1.5 text-[0.8rem] font-semibold text-ink">Your Business</p>
                <div className="mt-1 flex gap-1 text-emerald">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 0, scale: 0.6 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.09 }}
                    >
                      <Star size={14} fill="currentColor" strokeWidth={0} />
                    </motion.span>
                  ))}
                </div>
                <p className="mt-2 text-[0.64rem] leading-snug text-muted">
                  &ldquo;The feedback a customer leaves is entirely up to them. We only make
                  the invitation consistent.&rdquo;
                </p>
                {step >= 3 && (
                  <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald/15 px-2 py-0.5 text-[0.55rem] font-semibold text-mint">
                    <Check size={9} /> Request workflow complete
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <p className="text-[0.62rem] text-muted/70">
        Illustrative workflow. Reviews are written by real customers and cannot be guaranteed.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* CRM pipeline                                                        */
/* ------------------------------------------------------------------ */

const CRM_STEPS = [
  1000, // 0 empty pipeline
  1100, // 1 website lead
  1100, // 2 call lead
  1100, // 3 review lead
  1200, // 4 first lead contacted
  1200, // 5 first lead booked
  1000, // 6 second lead contacted
  2200, // 7 result
] as const;

const P = { web: 1, call: 2, review: 3, contacted: 4, booked: 5, contacted2: 6, result: 7 };

const LEADS = [
  { id: "web", job: "Kitchen remodel", source: "Website", arrive: P.web },
  { id: "call", job: "Leak repair", source: "Missed call", arrive: P.call },
  { id: "review", job: "AC tune-up", source: "Review", arrive: P.review },
] as const;

const COLUMNS = [
  { key: "new", label: "New" },
  { key: "contacted", label: "Contacted" },
  { key: "booked", label: "Booked" },
] as const;

export function CrmDemo({ paused = false, speed = 1 }: { paused?: boolean; speed?: number }) {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const { beat, cycle } = useStory(CRM_STEPS, inView, paused, speed);

  const stageOf = (id: string) => {
    if (id === "web") return beat >= P.booked ? "booked" : beat >= P.contacted ? "contacted" : "new";
    if (id === "call") return beat >= P.contacted2 ? "contacted" : "new";
    return "new";
  };

  const activeLabel = beat >= P.booked ? 2 : beat >= P.contacted ? 1 : 0;

  return (
    <div ref={ref}>
      <DemoFade cycle={cycle}>
        <DemoHead
          title="Every lead tracked. Nothing lost."
          labels={["Leads arrive from every channel", "You work each lead", "Jobs get booked"]}
          activeLabel={activeLabel}
        />

        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5 rounded-xl border border-line bg-white/[0.02] px-2.5 py-1.5">
            <span className="flex items-center gap-1.5 text-[0.55rem] uppercase tracking-[0.1em] text-sage">
              <Inbox size={10} /> One pipeline
            </span>
            <span className="flex items-center gap-1.5">
              {LEADS.map((lead) => (
                <span
                  key={lead.id}
                  className={clsx(
                    "rounded-full px-1.5 py-0.5 text-[0.48rem] font-semibold transition-colors duration-300",
                    beat >= lead.arrive
                      ? "bg-emerald/15 text-mint"
                      : "bg-white/[0.04] text-muted/50"
                  )}
                >
                  {lead.source}
                </span>
              ))}
            </span>
          </div>

          <LayoutGroup>
            <div className="grid grid-cols-3 gap-2">
              {COLUMNS.map((col) => {
                const cards = LEADS.filter(
                  (lead) => beat >= lead.arrive && stageOf(lead.id) === col.key
                );
                return (
                  <div
                    key={col.key}
                    className="min-h-[9rem] rounded-xl border border-line bg-white/[0.02] p-1.5"
                  >
                    <div className="flex items-center justify-between px-0.5">
                      <span className="text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-sage">
                        {col.label}
                      </span>
                      <span className="text-[0.5rem] text-muted/60">{cards.length}</span>
                    </div>
                    <div className="mt-1.5 space-y-1.5">
                      {cards.map((lead) => (
                        <motion.div
                          key={lead.id}
                          layoutId={`lead-${lead.id}`}
                          transition={{ duration: 0.55, ease: DEMO_EASE }}
                          className={clsx(
                            "rounded-lg border p-1.5",
                            col.key === "booked"
                              ? "border-emerald/50 bg-emerald/[0.09]"
                              : col.key === "contacted"
                                ? "border-emerald/25 bg-emerald/[0.04]"
                                : "border-line bg-[#0d1712]"
                          )}
                        >
                          <p className="text-[0.55rem] font-semibold leading-tight text-ink">
                            {lead.job}
                          </p>
                          <p className="mt-0.5 text-[0.48rem] leading-tight text-muted">
                            {lead.source}
                          </p>
                          {col.key === "booked" ? (
                            <p className="mt-1 flex items-center gap-0.5 text-[0.45rem] font-semibold text-mint">
                              <CalendarCheck size={8} /> Today
                            </p>
                          ) : null}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-line bg-[#0d1712] px-2.5 py-1.5">
            <span className="text-[0.55rem] uppercase tracking-[0.1em] text-sage">
              Booked this week
            </span>
            <span className="text-[0.85rem] font-bold text-ink">{beat >= P.booked ? 1 : 0}</span>
          </div>

          <ResultLine show={beat >= P.result}>
            <BadgeCheck size={12} /> Three leads in. None lost.
          </ResultLine>
        </div>
      </DemoFade>
    </div>
  );
}
