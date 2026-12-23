"use client";

import { useEffect } from "react";

/**
 * Loads the official Cal.com embed once, then initialises it.
 * The embed opens a popup for any element with data-cal-link.
 *
 * The script is third-party and heavy, so it is not part of the first load.
 * It starts after the browser is idle, or on the first sign that the visitor
 * is about to use the page (a tap, a key or a scroll). That keeps the booking
 * popup working while the page paints and becomes usable sooner on a phone.
 */

const SRC = "https://app.cal.com/embed/embed.js";
const IDLE_TIMEOUT = 1500;

type CalFn = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns?: Record<string, CalFn>;
  q?: unknown[][];
};

let started = false;

function bootCal() {
  const win = window as unknown as { Cal?: CalFn; __calFailed?: boolean };
  if (started) return win.Cal;
  started = true;

  const push = (api: CalFn, args: unknown[]) => {
    api.q = api.q || [];
    api.q.push(args);
  };

  if (!win.Cal) {
    const doc = document;
    const loader = function (...args: unknown[]) {
      const cal = loader as CalFn;
      if (!cal.loaded) {
        cal.ns = {};
        cal.q = cal.q || [];
        const script = doc.createElement("script");
        script.src = SRC;
        script.addEventListener("error", () => {
          win.__calFailed = true;
        });
        doc.head.appendChild(script);
        cal.loaded = true;
      }
      if (args[0] === "init") {
        const api = function (...inner: unknown[]) {
          push(api as CalFn, inner);
        } as CalFn;
        api.q = api.q || [];
        const namespace = args[1];
        if (typeof namespace === "string") {
          cal.ns = cal.ns || {};
          cal.ns[namespace] = api;
          push(api, args);
          push(cal, ["initNamespace", namespace]);
        } else {
          push(cal, args);
        }
        return;
      }
      push(cal, args);
    } as CalFn;
    win.Cal = loader;
  }

  const Cal = win.Cal as CalFn;
  Cal("init", { origin: "https://cal.com" });
  Cal("ui", {
    theme: "dark",
    layout: "month_view",
    hideEventTypeDetails: false,
    styles: { branding: { brandColor: "#18a66a" } },
  });

  // The loader appends the script during init; watch it for a load error.
  const script = document.querySelector<HTMLScriptElement>(`script[src^="${SRC}"]`);
  if (script) {
    script.addEventListener("error", () => {
      win.__calFailed = true;
    });
  }

  return Cal;
}

export function CalEmbed() {
  useEffect(() => {
    let booted = false;
    let cancelIdle: (() => void) | null = null;

    const start = () => {
      if (booted) return;
      booted = true;
      cleanup();
      bootCal();
    };

    const events: string[] = [
      "pointerdown",
      "keydown",
      "touchstart",
      "wheel",
      "scroll",
      "renov:boot-cal",
    ];

    const onIntent = () => start();

    const cleanup = () => {
      events.forEach((name) => document.removeEventListener(name, onIntent));
      cancelIdle?.();
      cancelIdle = null;
    };

    events.forEach((name) =>
      document.addEventListener(name, onIntent, { passive: true, once: true })
    );

    // Fallback for a visitor who only reads: start after the browser is idle.
    const idle = window.requestIdleCallback;
    if (typeof idle === "function") {
      const handle = idle(start, { timeout: IDLE_TIMEOUT });
      cancelIdle = () => window.cancelIdleCallback?.(handle);
    } else {
      const handle = window.setTimeout(start, IDLE_TIMEOUT);
      cancelIdle = () => window.clearTimeout(handle);
    }

    return cleanup;
  }, []);
  return null;
}
