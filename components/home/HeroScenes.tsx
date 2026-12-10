"use client";

import { motion } from "framer-motion";
import {
  Check,
  Facebook,
  FileText,
  Instagram,
  MessageSquare,
  PhoneMissed,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import clsx from "clsx";
import { DEMO_EASE, DemoFade, ResultLine, useStory } from "@/components/demos/demoKit";

/**
 * Three compact scenes for the hero showcase.
 * Same visual language as the service demos, sized for the hero column.
 * All content is generic and fictional.
 */

type SceneProps = { paused?: boolean; speed?: number };

const card = "rounded-2xl border border-line bg-[#0d1712] p-3";

/* ------------------------------------------------------------------ */
/* Blog content                                                        */
/* ------------------------------------------------------------------ */

const ARTICLES = [
  { title: "How to spot a slow leak", tag: "Plumbing" },
  { title: "When to replace a water heater", tag: "Plumbing" },
  { title: "Spring AC tune-up checklist", tag: "HVAC" },
];

export function BlogScene({ paused = false, speed = 1 }: SceneProps) {
  const { beat, cycle } = useStory([1100, 1300, 1500, 1500, 2400], true, paused, speed);

  return (
    <div>
      <DemoFade cycle={cycle}>
        <div className={card}>
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[0.72rem] font-semibold text-ink">
              <FileText size={12} className="text-emerald" /> Your blog
            </p>
            <span className="rounded-full border border-line px-2 py-0.5 text-[0.52rem] font-medium text-sage">
              Weekly
            </span>
          </div>

          <div className="mt-2.5 space-y-1.5">
            {ARTICLES.map((a, i) => {
              const shown = i === 0 ? beat >= 2 : true;
              const published = i === 0 && beat >= 3;
              return (
                <motion.div
                  key={a.title}
                  initial={false}
                  animate={{ opacity: shown ? 1 : 0.25, y: 0 }}
                  transition={{ duration: 0.4, ease: DEMO_EASE }}
                  className={clsx(
                    "flex items-center gap-2 rounded-lg border px-2 py-1.5 transition-colors duration-500",
                    published
                      ? "border-emerald/40 bg-emerald/[0.08]"
                      : "border-line/60 bg-white/[0.02]"
                  )}
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-emerald/12 text-emerald">
                    <FileText size={10} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.66rem] font-medium text-ink">
                      {shown ? a.title : "Next article"}
                    </p>
                    <p className="text-[0.52rem] text-muted">{a.tag}</p>
                  </div>
                  {i === 0 ? (
                    <span
                      className={clsx(
                        "shrink-0 rounded-full px-1.5 py-0.5 text-[0.46rem] font-semibold uppercase tracking-[0.06em] transition-colors duration-500",
                        published
                          ? "bg-emerald/20 text-mint"
                          : beat >= 2
                            ? "bg-white/[0.06] text-sage"
                            : "bg-white/[0.04] text-muted/60"
                      )}
                    >
                      {published ? "Published" : beat >= 2 ? "Drafting" : "Queued"}
                    </span>
                  ) : null}
                </motion.div>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center gap-1.5 border-t border-line/60 pt-2 text-[0.54rem] text-muted">
            <Sparkles size={9} className="text-sage" />
            {beat >= 3 ? "1 new article this week" : "Topic research in progress"}
          </div>
        </div>

        <ResultLine show={beat >= 4}>
          <Check size={12} strokeWidth={3} /> Fresh content, every week.
        </ResultLine>
      </DemoFade>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* All-in-one inbox                                                    */
/* ------------------------------------------------------------------ */

const MESSAGES = [
  { label: "Facebook", Icon: Facebook, name: "Sarah M.", text: "Do you do kitchen remodels?" },
  { label: "Instagram", Icon: Instagram, name: "Dana R.", text: "Quote for a bathroom reno?" },
  { label: "Text", Icon: MessageSquare, name: "Jamie T.", text: "Running 10 min late" },
  { label: "Call", Icon: PhoneMissed, name: "Missed call", text: "Callback requested" },
];

export function InboxScene({ paused = false, speed = 1 }: SceneProps) {
  const { beat, cycle } = useStory([800, 900, 900, 900, 900, 2400], true, paused, speed);

  return (
    <div>
      <DemoFade cycle={cycle}>
        <div className={card}>
          <div className="flex items-center justify-between">
            <p className="text-[0.72rem] font-semibold text-ink">One inbox</p>
            <span className="rounded-full bg-emerald/15 px-2 py-0.5 text-[0.5rem] font-semibold text-mint">
              {Math.min(beat, 4)} new
            </span>
          </div>

          <div className="mt-2.5 space-y-1.5">
            {MESSAGES.map((m, i) => {
              const shown = beat >= i + 1;
              return (
                <motion.div
                  key={m.label}
                  initial={false}
                  animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 6 }}
                  transition={{ duration: 0.35, ease: DEMO_EASE }}
                  className="flex items-center gap-2 rounded-lg border border-line/60 bg-white/[0.02] px-2 py-1.5"
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded bg-emerald/12 text-emerald">
                    <m.Icon size={10} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.64rem] font-medium text-ink">{m.name}</p>
                    <p className="truncate text-[0.52rem] text-muted">{m.text}</p>
                  </div>
                  <span className="shrink-0 rounded bg-white/[0.06] px-1.5 py-0.5 text-[0.44rem] font-semibold uppercase tracking-[0.04em] text-sage">
                    {m.label}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        <ResultLine show={beat >= 5}>
          <Check size={12} strokeWidth={3} /> Every message in one place.
        </ResultLine>
      </DemoFade>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Maintenance                                                         */
/* ------------------------------------------------------------------ */

const CHECKS = [
  { label: "Security updates applied", Icon: ShieldCheck },
  { label: "Backup completed", Icon: RefreshCw },
  { label: "Content edits published", Icon: FileText },
];

export function MaintenanceScene({ paused = false, speed = 1 }: SceneProps) {
  const { beat, cycle } = useStory([1000, 1100, 1100, 1100, 2400], true, paused, speed);

  return (
    <div>
      <DemoFade cycle={cycle}>
        <div className={card}>
          <div className="flex items-center justify-between">
            <p className="text-[0.72rem] font-semibold text-ink">Site status</p>
            <span className="flex items-center gap-1 rounded-full bg-emerald/15 px-2 py-0.5 text-[0.5rem] font-semibold text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> Online
            </span>
          </div>

          <div className="mt-2.5 space-y-1.5">
            {CHECKS.map((c, i) => {
              const done = beat >= i + 1;
              return (
                <div
                  key={c.label}
                  className={clsx(
                    "flex items-center gap-2 rounded-lg border px-2 py-1.5 transition-colors duration-500",
                    done ? "border-emerald/35 bg-emerald/[0.07]" : "border-line/60 bg-white/[0.02]"
                  )}
                >
                  <span
                    className={clsx(
                      "grid h-5 w-5 shrink-0 place-items-center rounded transition-colors duration-500",
                      done ? "bg-emerald/20 text-mint" : "bg-white/[0.05] text-sage"
                    )}
                  >
                    {done ? <Check size={10} strokeWidth={3} /> : <c.Icon size={10} />}
                  </span>
                  <p className="flex-1 text-[0.64rem] text-ink/90">{c.label}</p>
                  <span
                    className={clsx(
                      "text-[0.48rem] font-semibold uppercase tracking-[0.06em] transition-opacity duration-500",
                      done ? "text-mint opacity-100" : "text-muted/60 opacity-70"
                    )}
                  >
                    {done ? "Done" : "Queued"}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-2.5 flex items-center justify-between border-t border-line/60 pt-2 text-[0.54rem] text-muted">
            <span>Uptime this month</span>
            <span className="font-semibold text-mint">99.9%</span>
          </div>
        </div>

        <ResultLine show={beat >= 4}>
          <Check size={12} strokeWidth={3} /> Your site stays current.
        </ResultLine>
      </DemoFade>
    </div>
  );
}
