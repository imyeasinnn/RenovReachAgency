"use client";

import { ArrowRight } from "lucide-react";
import clsx from "clsx";

/**
 * One booking button for the whole site.
 * It opens the Cal.com popup through the official embed.
 * If the embed script cannot load, it opens the booking page in a new tab.
 */

export const CAL_LINK = "renov-reach/review";
export const CAL_URL = "https://cal.com/renov-reach/review";
export const CAL_CONFIG = '{"layout":"month_view"}';

function calFailed() {
  if (typeof window === "undefined") return true;
  const w = window as unknown as { Cal?: unknown; __calFailed?: boolean };
  return w.__calFailed === true || typeof w.Cal !== "function";
}

export function BookButton({
  variant = "primary",
  size = "md",
  full = false,
  className,
  arrow = true,
  label,
}: {
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  full?: boolean;
  className?: string;
  arrow?: boolean;
  label?: string;
}) {
  return (
    <button
      type="button"
      data-cal-link={CAL_LINK}
      data-cal-config={CAL_CONFIG}
      onPointerDown={() => {
        // Start the Cal.com embed now, so it is ready before the click lands.
        window.dispatchEvent(new CustomEvent("renov:boot-cal"));
      }}
      onClick={(event) => {
        // Let the header close the mobile menu (and its scroll lock) first.
        window.dispatchEvent(new CustomEvent("renov:book"));
        if (!calFailed()) return;
        event.preventDefault();
        window.open(CAL_URL, "_blank", "noopener,noreferrer");
      }}
      className={clsx(
        "btn",
        variant === "primary" ? "btn-primary" : "btn-ghost",
        size === "sm" && "btn-sm",
        full && "w-full",
        className
      )}
    >
      {label ? (
        <span>{label}</span>
      ) : (
        <>
          <span className="sm:hidden">Book a Call</span>
          <span className="hidden sm:inline">Book a Free Call</span>
        </>
      )}
      {arrow && <ArrowRight size={16} />}
    </button>
  );
}
