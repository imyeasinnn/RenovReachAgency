"use client";

import { useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useReducedMotion, type Variants } from "framer-motion";
import clsx from "clsx";
import { HoldLastBeat } from "@/components/ui/playback";

/** One motion standard for the whole site. */
const EASE = [0.22, 1, 0.36, 1] as const;
const DURATION = 0.45;
const DISTANCE = 20;
const STAGGER = 0.08;

/**
 * Fade-up on first sight.
 *
 * This is plain CSS plus one shared scroll check, not a motion component.
 * The markup is visible by default, so the text is in the page for a crawler
 * and for a reader without JavaScript. The script hides a block only after it
 * has confirmed the block is below the fold, then reveals it on the way in.
 * If the browser has no IntersectionObserver, or it never fires, a scroll or a
 * resize still reveals the block, so it can never stay invisible.
 */

type Waiter = { el: HTMLElement; show: () => void };
const waiters = new Set<Waiter>();
let watching = false;

function inViewport(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const h = window.innerHeight || document.documentElement.clientHeight;
  return rect.top < h * 0.95 && rect.bottom > 0;
}

function sweep() {
  for (const waiter of Array.from(waiters)) {
    if (inViewport(waiter.el)) {
      waiter.show();
      waiters.delete(waiter);
    }
  }
}

function watch() {
  if (watching) return;
  watching = true;
  window.addEventListener("scroll", sweep, { passive: true });
  window.addEventListener("resize", sweep);
}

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
  const Tag = as as "div";
  const ref = useRef<HTMLDivElement | null>(null);
  const [waiting, setWaiting] = useState(false);
  const [shown, setShown] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduce || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    // On screen at mount: leave it alone, with no movement.
    if (inViewport(el)) return;

    // Below the fold: hold it back, then release it when it comes in.
    setWaiting(true);
    const waiter: Waiter = { el: el, show: () => setShown(true) };
    waiters.add(waiter);
    watch();

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "function") {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShown(true);
            waiters.delete(waiter);
            observer?.disconnect();
          }
        },
        { rootMargin: "0px 0px -5% 0px" }
      );
      observer.observe(el);
    }

    return () => {
      waiters.delete(waiter);
      observer?.disconnect();
    };
  }, [reduce]);

  return (
    <Tag
      ref={ref}
      className={clsx("reveal", waiting && !shown && "reveal-wait", className)}
      style={
        {
          transitionDelay: `${Math.min(Math.max(delay, 0), 0.4)}s`,
          "--reveal-y": `${y}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </Tag>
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
 * Inside the hero showcase it stops on the last step instead of looping.
 */
export function useCycle(
  count: number,
  ms = 2400,
  active = true,
  paused = false,
  speed = 1
) {
  const reduce = useReducedMotion();
  const holdLast = useContext(HoldLastBeat);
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
    // Paused holds the current step: it does not rewind.
    if (paused) return;
    // Held by the hero showcase: the last step stays until the scene ends.
    if (holdLast && step >= count - 1) return;
    const id = window.setTimeout(() => setStep((s) => (s + 1) % count), ms / speed);
    return () => window.clearTimeout(id);
  }, [active, count, ms, reduce, paused, speed, step, holdLast]);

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
