"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import clsx from "clsx";
import { useOnScreen } from "@/components/ui/Reveal";
import { HoldLastBeat } from "@/components/ui/playback";
import { DEMO_EASE } from "@/components/demos/demoKit";
import { WebsiteLeadDemo } from "@/components/demos/WebsiteLeadDemo";
import { SeoDemo } from "@/components/demos/SiteDemos";
import { CrmDemo, MissedCallDemo } from "@/components/demos/MessageDemos";
import ReviewAutomationWidget from "@/components/ReviewAutomationWidget";
import { BlogScene, InboxScene, MaintenanceScene } from "@/components/home/HeroScenes";
import { services } from "@/lib/content";

/**
 * Hero showcase: one service at a time.
 * Part A types the service headline, part B plays that service's demo.
 * The scene advances on a timer, pauses on hover or touch, and only runs
 * while the hero is on screen. Reduced motion shows the final frame.
 *
 * One timer owns the scene: the demo inside plays its beats once and holds
 * the last one, so a finished scene can never start over before it leaves.
 */

type DemoProps = { paused?: boolean; speed?: number; scale?: number };

type Scene = {
  slug: string;
  headline: string;
  Demo: (props: DemoProps) => React.JSX.Element;
  speed: number;
  demoMs: number;
  /** Shrinks the tallest demos so the panel keeps one height. */
  scale: number;
};

const headlineOf = (slug: string) => services.find((s) => s.slug === slug)?.headline ?? "";

/** The review widget runs its own loop; in the showcase it plays one pass and holds the last frame. */
const ReviewScene = ({ paused }: DemoProps) => (
  <ReviewAutomationWidget
    businessName="Your Company"
    customer="Dana"
    job="Kitchen remodel"
    paused={paused}
    loop={false}
  />
);

const SCENES: Scene[] = [
  {
    slug: "google-review-automation",
    headline: headlineOf("google-review-automation"),
    Demo: ReviewScene,
    speed: 1,
    demoMs: 14000,
    scale: 1,
  },
  {
    slug: "website-design",
    headline: headlineOf("website-design"),
    Demo: WebsiteLeadDemo,
    speed: 1.6,
    demoMs: 15400,
    scale: 0.92,
  },
  {
    slug: "local-seo",
    headline: headlineOf("local-seo"),
    Demo: SeoDemo,
    speed: 1,
    demoMs: 8800,
    scale: 1,
  },
  {
    slug: "seo-blog-content",
    headline: headlineOf("seo-blog-content"),
    Demo: BlogScene,
    speed: 1,
    demoMs: 7800,
    scale: 1,
  },
  {
    slug: "missed-call-text-back",
    headline: headlineOf("missed-call-text-back"),
    Demo: MissedCallDemo,
    speed: 1.4,
    demoMs: 13000,
    scale: 0.92,
  },
  {
    slug: "all-in-one-inbox",
    headline: headlineOf("all-in-one-inbox"),
    Demo: InboxScene,
    speed: 1,
    demoMs: 6800,
    scale: 1,
  },
  {
    slug: "crm-unified-inbox",
    headline: headlineOf("crm-unified-inbox"),
    Demo: CrmDemo,
    speed: 1,
    demoMs: 8800,
    scale: 1,
  },
  {
    slug: "website-maintenance",
    headline: headlineOf("website-maintenance"),
    Demo: MaintenanceScene,
    speed: 1,
    demoMs: 6700,
    scale: 1,
  },
];

const TYPE_MS = 55;
/** How long the finished demo frame stays up before the scene fades out. */
const TAIL_MS = 400;
/** The value is fixed, so the provider never remounts the demo. */
const HOLD = true;

export function HeroShowcase() {
  const reduce = useReducedMotion();
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const [index, setIndex] = useState(0);
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<"typing" | "playing">("typing");
  const [held, setHeld] = useState(false);
  /** Time left in the current scene, so a pause resumes instead of restarting. */
  const playLeft = useRef(0);
  const timedScene = useRef("");

  const scene = SCENES[index];
  const paused = held || !inView;
  const typing = phase === "typing";
  const shown = reduce ? scene.headline : scene.headline.slice(0, typed);

  const go = useCallback((next: number) => {
    setIndex(((next % SCENES.length) + SCENES.length) % SCENES.length);
    setTyped(0);
    setPhase("typing");
  }, []);

  // Part A: type the headline, one character at a time.
  useEffect(() => {
    if (reduce) {
      setTyped(scene.headline.length);
      setPhase("playing");
      return;
    }
    if (paused || phase !== "typing") return;
    if (typed >= scene.headline.length) {
      const id = window.setTimeout(() => setPhase("playing"), 350);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => setTyped((n) => n + 1), TYPE_MS);
    return () => window.clearTimeout(id);
  }, [typed, phase, paused, reduce, scene.headline]);

  // Part B: let the demo play, then move to the next service.
  // Hover and scroll pauses take time out of the countdown instead of
  // starting it again, so a resume never replays the scene from its start.
  useEffect(() => {
    if (reduce || phase !== "playing") return;
    if (timedScene.current !== scene.slug) {
      timedScene.current = scene.slug;
      playLeft.current = scene.demoMs / scene.speed + TAIL_MS;
    }
    if (paused) return;
    const startedAt = performance.now();
    const id = window.setTimeout(() => {
      playLeft.current = 0;
      go(index + 1);
    }, playLeft.current);
    return () => {
      window.clearTimeout(id);
      playLeft.current = Math.max(0, playLeft.current - (performance.now() - startedAt));
    };
  }, [phase, paused, reduce, index, go, scene.slug, scene.demoMs, scene.speed]);

  return (
    <div
      ref={ref}
      className="relative mx-auto w-full max-w-[26rem]"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={() => setHeld(false)}
      onTouchCancel={() => setHeld(false)}
      aria-label="Showcase: each service in action"
    >
      <div className="rounded-3xl border border-line bg-[#0c1511] p-3 shadow-panel sm:p-4">
        <div className="flex items-center justify-between px-1">
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-sage">
            See it working
          </p>
          <p className="text-[0.62rem] tabular-nums text-muted">
            {index + 1} / {SCENES.length}
          </p>
        </div>

        {/* Typed headline: fixed height so the panel never jumps between scenes. */}
        <div className="mt-2 flex min-h-[3.6rem] items-start px-1">
          <p className="font-display text-[1.05rem] font-bold leading-snug tracking-[-0.02em] text-ink sm:text-[1.15rem]">
            {shown}
            {typing && !reduce ? (
              <span
                aria-hidden
                className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[0.12em] animate-pulse bg-mint align-middle"
              />
            ) : null}
          </p>
        </div>

        <div className="relative mt-3 h-[37rem]">
          <AnimatePresence mode="wait" initial={false}>
            {phase === "playing" ? (
              <motion.div
                key={scene.slug}
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: DEMO_EASE }}
                className="absolute inset-0 flex items-start justify-center"
              >
                <div
                  style={{
                    width: `${100 / scene.scale}%`,
                    transform: `scale(${scene.scale})`,
                    transformOrigin: "top center",
                  }}
                >
                  <HoldLastBeat.Provider value={HOLD}>
                    <scene.Demo paused={paused} speed={scene.speed} scale={scene.scale} />
                  </HoldLastBeat.Provider>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {SCENES.map((s, i) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => go(i)}
              aria-label={`Play ${s.headline}`}
              aria-current={i === index ? "true" : undefined}
              className={clsx(
                "h-1.5 rounded-full transition-[width,background-color] duration-300",
                i === index ? "w-5 bg-emerald" : "w-1.5 bg-line hover:bg-sage/60"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
