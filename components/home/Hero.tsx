"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { BookButton } from "@/components/booking/Booking";
import { HeroShowcase } from "@/components/home/HeroShowcase";

const EASE = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pt-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[26rem] w-[40rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[110px]" />
        <div className="absolute inset-x-0 top-0 h-[30rem] opacity-[0.14] panel-grid fade-bottom" />
      </div>

      <div className="relative mx-auto grid w-full max-w-[1180px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <motion.div
          initial={reduce ? false : "hidden"}
          animate="show"
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          <motion.span variants={fadeUp} className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            For US contractors and home-service businesses
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="display mt-5 text-[clamp(2.15rem,7.4vw,3rem)] sm:text-[clamp(2.6rem,4.6vw,3.5rem)] lg:text-[clamp(2.7rem,3.6vw,3.4rem)]"
          >
            <span className="block">More Leads.</span>
            <span className="block">Better Websites.</span>
            <span className="block text-mint">Less Work.</span>
          </motion.h1>

          <motion.p variants={fadeUp} className="lead mt-5 max-w-lg text-pretty">
            A marketing agency for contractors: contractor website design, local SEO and automated
            lead follow-up for home-service businesses across the USA.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-7">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <BookButton label="Book a Free 15-Minute Call" />
              <Link href="/services" className="btn btn-ghost">
                Explore Our Services <ArrowRight size={16} />
              </Link>
            </div>

            <p className="mt-4 text-[0.9rem] font-medium text-ink">
              ${297}/month <span className="text-muted">|</span> $0 setup fee{" "}
              <span className="text-muted">|</span> No long-term contract
            </p>

            <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8rem] text-muted">
              <span className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald" strokeWidth={3} /> One team, one invoice
              </span>
              <span className="flex items-center gap-1.5">
                <Check size={13} className="text-emerald" strokeWidth={3} /> Month to month
              </span>
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15, ease: EASE }}
          className="relative"
        >
          <HeroShowcase />
        </motion.div>
      </div>
    </section>
  );
}
