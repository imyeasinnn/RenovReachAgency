"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import clsx from "clsx";

/** One motion standard for the whole site. */
const EASE = [0.22, 1, 0.36, 1] as const;
const DURATION = 0.45;
const DISTANCE = 20;
const STAGGER = 0.08;

export function Reveal({
  children,
  delay = 0,
  y = DISTANCE,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "span";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: DURATION, delay: Math.min(delay, 0.4), ease: EASE }}
    >
      {children}
    </MotionTag>
  );
}

export const staggerParent: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: STAGGER } },
};

export const staggerChild: Variants = {
  hidden: { opacity: 0, y: DISTANCE },
  show: { opacity: 1, y: 0, transition: { duration: DURATION, ease: EASE } },
};

/**
 * Plays a step sequence while the element is on screen, then loops.
 * The timer stops when the element leaves the viewport, so nothing runs
 * off screen and the sequence starts again from step 1 on the next visit.
 */
export function useCycle(count: number, ms = 2400, active = true) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) {
      setStep(count - 1);
      return;
    }
    if (!active) {
      setStep(0);
      return;
    }
    const id = window.setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => window.clearInterval(id);
  }, [active, count, ms, reduce]);

  return reduce ? count - 1 : step;
}

/** The one calm loop on the site: the hero visual. Runs only while visible. */
export function useLoop(count: number, ms = 3000, active = true) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce || !active) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => window.clearInterval(id);
  }, [count, ms, reduce, active]);

  return reduce ? count - 1 : step;
}

/**
 * True as soon as any part of the element is on screen.
 * A fraction threshold never fires for a block taller than a short viewport,
 * which left the demos frozen at step 1 on small screens.
 */
export function useOnScreen<T extends HTMLElement>(amount: number | "some" | "all" = "some") {
  const ref = useRef<T | null>(null);
  const inView = useInView(ref, { amount });
  return { ref, inView };
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={clsx("max-w-2xl", align === "center" && "mx-auto text-center", className)}
    >
      {eyebrow ? (
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
      ) : null}
      <Reveal delay={STAGGER}>
        <h2 className="h2 mt-4 text-balance">{title}</h2>
      </Reveal>
      {body ? (
        <Reveal delay={STAGGER * 2}>
          <p className="lead mt-4 text-pretty">{body}</p>
        </Reveal>
      ) : null}
    </div>
  );
}
