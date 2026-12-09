import { Reveal } from "@/components/ui/Reveal";
import { BookButton } from "@/components/booking/Booking";
import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  body?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line/60">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-1/2 h-[24rem] w-[38rem] -translate-x-1/2 rounded-full bg-emerald/[0.09] blur-[110px]" />
        <div className="absolute inset-0 opacity-[0.12] panel-grid fade-bottom" />
      </div>
      <div className="wrap relative py-12 sm:py-16">
        <Reveal>
          <span className="eyebrow">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
            {eyebrow}
          </span>
        </Reveal>
        <Reveal delay={0.08}>
          <h1 className="h2 mt-4 max-w-3xl text-balance">{title}</h1>
        </Reveal>
        {body ? (
          <Reveal delay={0.16}>
            <p className="lead mt-4 max-w-2xl text-pretty">{body}</p>
          </Reveal>
        ) : null}
        <Reveal delay={0.24}>
          <div className="mt-7">
            <BookButton />
          </div>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
