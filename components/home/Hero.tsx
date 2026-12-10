"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, CalendarCheck, Check, MessageSquare, PhoneMissed } from "lucide-react";
import clsx from "clsx";
import { BookButton } from "@/components/booking/Booking";
import { useLoop, useOnScreen } from "@/components/ui/Reveal";

const labels = ["Phone rings", "Auto-text replies", "Job booked"];

export function Hero() {
  const reduce = useReducedMotion();
  const { ref: visualRef, inView } = useOnScreen<HTMLDivElement>();
  const step = useLoop(3, 3000, inView);

  return (
    <section className="relative overflow-hidden pb-12 pt-8 sm:pb-20 sm:pt-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[26rem] w-[40rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-[30rem] opacity-[0.14] panel-grid fade-bottom" />
      </div>

      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <motion.div
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="eyebrow"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            For local service businesses
          </motion.span>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="display mt-4 text-balance sm:mt-5"
          >
            More booked jobs from the{" "}
            <span className="bg-gradient-to-br from-mint via-sage to-emerald bg-clip-text text-transparent">
              calls you miss.
            </span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="lead mt-4 max-w-md text-pretty"
          >
            Website, local SEO and automatic follow-up for contractors. One plan, $347 a month.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-6"
          >
            <BookButton className="w-full sm:w-auto" />
            <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8rem] text-muted">
              <span className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald" strokeWidth={3} /> Free 15-minute call
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald" strokeWidth={3} /> $0 setup fee
              </span>
            </p>
          </motion.div>
        </motion.div>

        {/* The offer, at a glance: rings, replies, booked. */}
        <motion.div
          ref={visualRef}
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[26rem]"
          aria-label="Diagram: a call is missed, an automatic text replies, the job is booked"
        >
          <div className="rounded-3xl border border-line bg-[#0c1511] p-3 shadow-panel sm:p-4">
            <div className="mb-2.5 flex items-center justify-between px-1">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-sage">
                How it works
              </p>
              <p className="text-[0.62rem] text-muted/80">Illustrative</p>
            </div>

            <ol className="space-y-2">
              {[
                {
                  icon: PhoneMissed,
                  title: "Phone rings",
                  detail: "You are on a job. No answer.",
                },
                {
                  icon: MessageSquare,
                  title: "Auto-text replies",
                  detail: "“Sorry we missed you — what do you need?”",
                },
                {
                  icon: CalendarCheck,
                  title: "Job booked",
                  detail: "Thursday, 10:00 AM · lead saved",
                },
              ].map((item, i) => {
                const active = step === i;
                const done = step > i;
                return (
                  <li key={item.title} className="relative">
                    <div className="relative flex items-start gap-3 overflow-hidden rounded-2xl border border-line bg-white/[0.02] p-3">
                      {/* Highlight is an opacity fade on a fixed layer: no layout, no repaint of text. */}
                      <span
                        aria-hidden
                        className={clsx(
                          "pointer-events-none absolute inset-0 rounded-2xl border border-emerald/45 bg-emerald/[0.09] transition-opacity duration-500 ease-out",
                          active ? "opacity-100" : "opacity-0"
                        )}
                      />
                      <span
                        className={clsx(
                          "relative mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-transform duration-500 ease-out",
                          active || done
                            ? "scale-105 border-emerald/40 bg-emerald/15 text-mint"
                            : "scale-100 border-line bg-white/[0.03] text-sage"
                        )}
                      >
                        {done ? <Check size={16} strokeWidth={3} /> : <item.icon size={16} />}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-sage">
                          Step {i + 1} · {labels[i]}
                        </p>
                        <p className="mt-0.5 text-[1rem] font-semibold leading-snug text-ink">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                    {i < 2 && (
                      <span
                        aria-hidden
                        className="ml-[1.9rem] flex h-3 items-center text-line"
                      >
                        <ArrowDown size={12} />
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="mt-3 flex items-center justify-between rounded-xl border border-line/70 bg-white/[0.02] px-3 py-2">
              <p className="text-[0.78rem] text-muted">$347 / month · $0 setup</p>
              <p className="text-[0.72rem] font-semibold text-mint">8 services</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
