"use client";

import { useContext, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { CheckCheck } from "lucide-react";
import { HoldLastBeat } from "@/components/ui/playback";

/**
 * Shared parts for the service demos.
 * One easing, one panel style, one step runner.
 * Only transform and opacity animate.
 */

export const DEMO_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Runs a list of timed beats, one timer at a time.
 * - rewinds when the demo leaves the screen
 * - jumps to the last beat for reduced motion
 * - `cycle` goes up at each restart, so demos can fade in cleanly
 * - inside the hero showcase it stops on the last beat instead of looping
 */
export function useStory(
  steps: readonly number[],
  active: boolean,
  paused = false,
  speed = 1
) {
  const reduce = useReducedMotion();
  const holdLast = useContext(HoldLastBeat);
  const last = steps.length - 1;
  const sig = steps.join(",");
  const [state, setState] = useState({ beat: 0, cycle: 0 });

  useEffect(() => {
    if (reduce) {
      setState({ beat: last, cycle: 0 });
      return;
    }
    if (!active) {
      setState({ beat: 0, cycle: 0 });
      return;
    }
    // Paused holds the current beat: it does not rewind.
    if (paused) return;
    // In the hero the story ends here: no restart timer, so the finished
    // scene can never replay while the showcase is still showing it.
    if (holdLast && state.beat >= last) return;
    const id = window.setTimeout(() => {
      setState((s) =>
        s.beat >= last ? { beat: 0, cycle: s.cycle + 1 } : { beat: s.beat + 1, cycle: s.cycle }
      );
    }, (steps[state.beat] ?? 900) / speed);
    return () => window.clearTimeout(id);
    // `sig` stands in for the steps array, which demos create on each render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, paused, speed, state.beat, state.cycle, last, reduce, sig, holdLast]);

  return { beat: reduce ? last : state.beat, cycle: state.cycle };
}

/**
 * Types a value once, starting at `startBeat`, and keeps it.
 * The value is never cleared while the story moves on:
 * it resets only when the story rewinds or moves past the start.
 */
export function useTypewriter({
  text,
  beat,
  startBeat,
  active,
  msPerChar = 55,
  paused = false,
}: {
  text: string;
  beat: number;
  startBeat: number;
  active: boolean;
  msPerChar?: number;
  paused?: boolean;
}) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!active) {
      setN(0);
      return;
    }
    // Paused keeps the characters typed so far.
    if (paused) return;
    if (beat < startBeat) {
      setN(0);
      return;
    }
    if (beat > startBeat) {
      // Story moved on (or reduced motion): show the full value once.
      setN(text.length);
      return;
    }
    if (n >= text.length) return;
    const prev = text[n - 1] ?? "";
    const pause = /[.,!?]/.test(prev) ? 150 : prev === " " ? 40 : 25;
    const id = window.setTimeout(() => setN((v) => v + 1), msPerChar + pause);
    return () => window.clearTimeout(id);
  }, [active, beat, startBeat, n, text, msPerChar]);

  if (beat < startBeat) return "";
  return text.slice(0, n);
}

/** Fades the whole demo in at each restart, so a reset never looks like a jump. */
export function DemoFade({ cycle, children }: { cycle: number; children: ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      key={reduce ? "static" : cycle}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.45, ease: DEMO_EASE }}
    >
      {children}
    </motion.div>
  );
}

export function DemoHead({
  title,
  labels,
  activeLabel,
}: {
  title: string;
  labels: string[];
  activeLabel: number;
}) {
  return (
    <div className="mb-3 space-y-2">
      <p className="text-[0.95rem] font-semibold leading-snug text-ink">{title}</p>
      <div className="flex flex-wrap gap-1.5">
        {labels.map((label, i) => (
          <span
            key={label}
            className={clsx(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.62rem] font-medium transition-colors duration-500",
              i === activeLabel
                ? "border-emerald/50 bg-emerald/12 text-mint"
                : i < activeLabel
                  ? "border-line bg-white/[0.03] text-sage"
                  : "border-line/60 text-muted"
            )}
          >
            <span
              className={clsx(
                "grid h-3.5 w-3.5 place-items-center rounded-full text-[0.5rem] font-bold",
                i <= activeLabel ? "bg-emerald/20 text-mint" : "border border-line/70"
              )}
            >
              {i < activeLabel ? <CheckCheck size={8} /> : i + 1}
            </span>
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

export function DemoCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("rounded-2xl border border-line bg-[#0d1712]", className)}>
      {children}
    </div>
  );
}

export function PhoneShell({
  label,
  children,
  className,
}: {
  label: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        "mx-auto w-full max-w-[15.5rem] rounded-[1.6rem] border border-line bg-[#0a120e] p-1.5",
        className
      )}
    >
      <div className="flex items-center justify-between px-2.5 py-1 text-[0.55rem] font-medium text-muted">
        <span>9:41</span>
        <span className="flex items-center gap-1">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald" />
          {label}
        </span>
      </div>
      <div className="relative overflow-hidden rounded-[1.3rem] border border-line/70 bg-[#0d1712]">
        <div className="mx-auto mt-1 h-1 w-12 rounded-full bg-white/10" />
        {children}
      </div>
    </div>
  );
}

export function Bubble({
  from,
  children,
  time,
}: {
  from: "in" | "out";
  children: ReactNode;
  time?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: DEMO_EASE }}
      className={clsx("flex", from === "out" ? "justify-end" : "justify-start")}
    >
      <div
        className={clsx(
          "max-w-[88%] rounded-2xl px-2.5 py-1.5 text-[0.68rem] leading-snug",
          from === "out"
            ? "rounded-br-md bg-emerald/90 text-[#04170e]"
            : "rounded-bl-md border border-line bg-white/[0.06] text-ink"
        )}
      >
        {children}
        {time ? (
          <span
            className={clsx(
              "mt-0.5 block text-[0.5rem]",
              from === "out" ? "text-[#04170e]" : "text-muted"
            )}
          >
            {time}
          </span>
        ) : null}
      </div>
    </motion.div>
  );
}

export function ResultLine({ show, children }: { show: boolean; children: ReactNode }) {
  return (
    <p
      aria-hidden={!show}
      className={clsx(
        "mt-3 flex items-center justify-center gap-1.5 text-center text-[0.78rem] font-semibold text-mint transition-[opacity,transform] duration-500 ease-out",
        show ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
      )}
    >
      {children}
    </p>
  );
}
