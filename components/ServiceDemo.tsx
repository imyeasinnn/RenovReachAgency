"use client";

import { Check } from "lucide-react";
import { DemoFrame, DemoNote } from "@/components/ui/DemoFrame";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import {
  BlogDemo,
  MaintenanceDemo,
  QuoteDemo,
  SeoDemo,
} from "@/components/demos/SiteDemos";

import { WebsiteLeadDemo } from "@/components/demos/WebsiteLeadDemo";
import { InboxDemo } from "@/components/demos/InboxDemo";
import { CrmDemo, MissedCallDemo } from "@/components/demos/MessageDemos";
import ReviewAutomationWidget from "@/components/ReviewAutomationWidget";
import type { Service } from "@/lib/content";
import clsx from "clsx";

const demoMap: Record<string, (props: { paused?: boolean; speed?: number }) => React.JSX.Element> = {
  website: WebsiteLeadDemo,
  seo: SeoDemo,
  blog: BlogDemo,
  "missed-call": MissedCallDemo,
  quote: QuoteDemo,
  inbox: InboxDemo,
  crm: CrmDemo,
  maintenance: MaintenanceDemo,
};

const demoMeta: Record<string, { title: string; note: string }> = {
  website: {
    title: "Website preview",
    note: "Illustrative website preview with fictional sample content.",
  },
  seo: {
    title: "Local search preview",
    note: "Illustrative search interface. Not actual Google results or ranking data.",
  },
  blog: {
    title: "Content workflow",
    note: "Illustrative publishing workflow with a fictional sample blog post.",
  },
  "missed-call": {
    title: "Missed-call text-back",
    note: "Simulated SMS conversation using a fictional number and customer.",
  },
  quote: {
    title: "Quote request form",
    note: "Simulated form submission with fictional sample lead data.",
  },
  inbox: {
    title: "Unified inbox",
    note: "Illustrative inbox with fictional sample customers. No live messages or customer data.",
  },
  crm: {
    title: "Lead dashboard",
    note: "Interface simulation with fictional sample records, not live customer data.",
  },
  maintenance: {
    title: "Site health overview",
    note: "Illustrative maintenance overview with sample status values.",
  },
};

export function ServiceDemo({
  service,
  index,
  showFeatures = true,
}: {
  service: Service;
  index: number;
  showFeatures?: boolean;
}) {
  const Demo = demoMap[service.demo] ?? WebsiteLeadDemo;
  const meta = demoMeta[service.demo];
  const isReview = service.demo === "reviews";
  const flip = index % 2 === 1 && !isReview;

  return (
    <section id={service.slug} className="section scroll-mt-28">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className={clsx(flip && "lg:order-2")}>
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-emerald/10 text-emerald">
                <Icon name={service.icon} size={18} />
              </span>
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-sage">
                Service {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="h2 mt-5 max-w-lg text-balance">{service.headline}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead mt-4 max-w-lg text-pretty">{service.description}</p>
          </Reveal>

          {showFeatures && service.features.length > 0 && (
            <Reveal delay={0.15}>
              <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {service.features.slice(0, 6).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[0.84rem] text-muted">
                    <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald/15 text-emerald">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal delay={0.24}>
            <div className="mt-7">
              <BookButton size="sm" />
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} y={26} className={clsx(flip && "lg:order-1")}>
          {isReview ? (
            <div className="relative mx-auto w-full max-w-[280px]">
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-full glow-emerald opacity-60 blur-2xl" />
              <ReviewAutomationWidget
                businessName="Your Company"
                customer="Dana"
                job="Kitchen remodel"
              />
            </div>
          ) : (
            <div className="relative">
              <div className="pointer-events-none absolute -inset-6 -z-10 rounded-full glow-emerald opacity-60 blur-2xl" />
              <DemoFrame title={meta.title}>
                <Demo />
              </DemoFrame>
              <DemoNote>{meta.note}</DemoNote>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
