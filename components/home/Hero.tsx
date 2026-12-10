"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { BookButton } from "@/components/booking/Booking";
import { HeroShowcase } from "@/components/home/HeroShowcase";

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-12 pt-4 sm:pb-20 sm:pt-6">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[26rem] w-[40rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-[30rem] opacity-[0.14] panel-grid fade-bottom" />
      </div>

      <div className="wrap relative grid items-center gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <motion.div
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.span
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="eyebrow"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            For local service businesses
          </motion.span>

          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="display mt-4 text-balance text-[clamp(1.15rem,5.9vw,1.4rem)] sm:mt-5 sm:text-[clamp(1.9rem,5vw,2.6rem)] lg:text-[clamp(2rem,2.5vw,2.4rem)]"
          >
            <span className="block whitespace-nowrap">Stop Losing Jobs.</span>
            <span className="block whitespace-nowrap">Start Growing Your Business.</span>
          </motion.h1>

          <motion.p
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="lead mt-4 max-w-md text-pretty"
          >
            Seven powerful tools and a professional website, all for $347/month — everything you
            need to attract, manage, and convert more customers.
          </motion.p>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-6"
          >
            <BookButton className="w-full sm:w-auto" />
            <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8rem] text-muted">
              <span className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald" strokeWidth={3} /> Free 15-minute call
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald" strokeWidth={3} /> $0 setup fee
              </span>
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <HeroShowcase />
        </motion.div>
      </div>
    </section>
  );
}
