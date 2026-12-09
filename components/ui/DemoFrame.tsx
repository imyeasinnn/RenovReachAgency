"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import clsx from "clsx";

export function DemoFrame({
  title,
  status = "Illustrative demo",
  children,
  className,
  bare = false,
}: {
  title: string;
  status?: string;
  children: ReactNode;
  className?: string;
  bare?: boolean;
}) {
  return (
    <div
      className={clsx(
        "relative overflow-hidden rounded-3xl border border-line bg-[#0d1712] shadow-panel",
        className
      )}
    >
      <div className="pointer-events-none absolute inset-0 opacity-70 surface-sheen" />
      {!bare && (
        <div className="relative flex items-center justify-between gap-3 border-b border-line/80 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <span className="flex gap-1.5" aria-hidden>
              <span className="h-2 w-2 rounded-full bg-[#33513f]" />
              <span className="h-2 w-2 rounded-full bg-[#33513f]" />
              <span className="h-2 w-2 rounded-full bg-[#33513f]" />
            </span>
            <span className="text-[0.74rem] font-semibold tracking-[0.02em] text-ink/80">
              {title}
            </span>
          </div>
          <span className="hidden items-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-2.5 py-1 text-[0.62rem] font-medium uppercase tracking-[0.1em] text-sage sm:inline-flex">
            <ShieldCheck size={11} />
            {status}
          </span>
        </div>
      )}
      <div className="relative p-4 sm:p-5">{children}</div>
    </div>
  );
}

export function DemoStatus({
  children,
  tone = "emerald",
}: {
  children: ReactNode;
  tone?: "emerald" | "muted" | "mint";
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.65rem] font-semibold",
        tone === "emerald" && "bg-emerald/15 text-mint",
        tone === "mint" && "bg-mint/10 text-mint",
        tone === "muted" && "bg-white/[0.05] text-muted"
      )}
    >
      {children}
    </motion.span>
  );
}

export function DemoNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-3 flex items-start gap-1.5 text-[0.64rem] leading-relaxed text-muted/70">
      <span aria-hidden className="mt-[3px] block h-1 w-1 shrink-0 rounded-full bg-sage/70" />
      {children}
    </p>
  );
}
