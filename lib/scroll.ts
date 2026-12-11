/** Scroll helpers that work with `html { scroll-behavior: smooth }`. */

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Go to the top of the page.
 * `smooth` animates; otherwise the jump is instant, even when the CSS asks for
 * smooth scrolling, so a new page never animates in from the old position.
 */
export function scrollToTop(smooth = false) {
  if (typeof window === "undefined") return;
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  const animate = smooth && !reducedMotion();

  if (!animate) root.style.scrollBehavior = "auto";
  window.scrollTo({ top: 0, left: 0, behavior: animate ? "smooth" : "auto" });
  if (!animate) root.style.scrollBehavior = previous;
}

/** Jump to a section, keeping the sticky header off the heading. */
export function scrollToId(id: string) {
  if (typeof window === "undefined") return false;
  const target = document.getElementById(decodeURIComponent(id));
  if (!target) return false;
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  target.scrollIntoView({ block: "start" });
  root.style.scrollBehavior = previous;
  return true;
}
