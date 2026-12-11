"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { scrollToId, scrollToTop } from "@/lib/scroll";

/**
 * Puts every new page at the top.
 *
 * Without this, the browser (or a smooth-scroll animation) keeps the scroll
 * position of the page you left, so a new page opens halfway down.
 * Hash links (/services#seo) still jump to their section. The back and forward
 * buttons keep the position the browser remembered.
 */
export function ScrollManager() {
  const pathname = usePathname();
  const fromHistory = useRef(false);

  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true;
      window.setTimeout(() => {
        fromHistory.current = false;
      }, 400);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  useEffect(() => {
    if (fromHistory.current) return;

    const hash = window.location.hash;
    if (hash.length > 1 && scrollToId(hash.slice(1))) return;

    scrollToTop(false);
    // Layout can grow after fonts and images land; check once more next frame.
    const frame = window.requestAnimationFrame(() => {
      if (window.scrollY > 1) scrollToTop(false);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return null;
}
