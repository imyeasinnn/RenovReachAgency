"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { faqs, type Faq } from "@/lib/content";
import clsx from "clsx";

export function FaqList({
  items,
  defaultOpen = 0,
  filterable = false,
}: {
  items?: Faq[];
  defaultOpen?: number | null;
  filterable?: boolean;
}) {
  const list = items ?? faqs;
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const [group, setGroup] = useState("All");

  const groups = useMemo(
    () => ["All", ...Array.from(new Set(list.map((f) => f.group)))],
    [list]
  );
  const visible = group === "All" ? list : list.filter((f) => f.group === group);

  return (
    <div>
      {filterable && (
        <div className="mb-7 flex flex-wrap gap-2">
          {groups.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => {
                setGroup(g);
                setOpen(null);
              }}
              className={clsx(
                "rounded-full border px-3.5 py-1.5 text-[0.75rem] font-medium transition-colors",
                group === g
                  ? "border-emerald/50 bg-emerald/12 text-mint"
                  : "border-line bg-white/[0.02] text-muted hover:text-ink"
              )}
              aria-pressed={group === g}
            >
              {g}
            </button>
          ))}
        </div>
      )}

      <div className="divide-y divide-line/80 overflow-hidden rounded-2xl border border-line bg-card/60">
        {visible.map((faq, i) => {
          const isOpen = open === i;
          return (
            <div key={faq.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-white/[0.02]"
                aria-expanded={isOpen}
              >
                <span className="text-[0.92rem] font-semibold leading-snug text-ink">
                  {faq.q}
                </span>
                <span
                  className={clsx(
                    "grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300",
                    isOpen
                      ? "rotate-180 border-emerald/50 bg-emerald/15 text-mint"
                      : "border-line text-muted"
                  )}
                >
                  <ChevronDown size={14} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 0.8, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 pr-12 text-[0.88rem] leading-relaxed text-muted">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
