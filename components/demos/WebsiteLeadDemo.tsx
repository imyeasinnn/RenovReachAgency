"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCheck,
  Globe,
  MessageSquare,
  Phone,
  Wrench,
} from "lucide-react";
import clsx from "clsx";
import { useOnScreen } from "@/components/ui/Reveal";
import {
  DEMO_EASE,
  DemoFade,
  DemoHead,
  ResultLine,
  useStory,
  useTypewriter,
} from "@/components/demos/demoKit";

/**
 * Website quote demo.
 * A visitor asks for a quote; the same lead lands on the owner's phone
 * and in the CRM. Typed values are stored and stay on screen until reset.
 * Every cursor target is measured, never hardcoded.
 */

const LEAD = {
  name: "Alex P.",
  phone: "(555) 010-2020",
  service: "Kitchen remodel",
  message: "Need a quote this week",
};

const LABELS = ["Customer asks for a quote", "You get a text", "Lead saved in your CRM"];

/** One beat at a time. Total loop is about 14.6 seconds. */
const STEPS = [
  900, // 0  page
  700, // 1  cursor to button
  350, // 2  press
  550, // 3  form opens
  450, // 4  cursor to name
  900, // 5  type name
  400, // 6  cursor to phone
  1300, // 7  type phone
  400, // 8  cursor to service
  700, // 9  pick service
  450, // 10 cursor to message
  1500, // 11 type message
  450, // 12 cursor to submit
  350, // 13 press submit
  800, // 14 confirmation
  650, // 15 pulse starts
  1000, // 16 phone on
  550, // 17 pulse to CRM
  1000, // 18 CRM on
  2000, // 19 result
] as const;

const B = {
  toBtn: 1,
  press: 2,
  open: 3,
  toName: 4,
  typeName: 5,
  toPhone: 6,
  typePhone: 7,
  toService: 8,
  pick: 9,
  toMessage: 10,
  typeMessage: 11,
  toSubmit: 12,
  submit: 13,
  thanks: 14,
  toPhone2: 15,
  phoneOn: 16,
  toCrm: 17,
  crmOn: 18,
  result: 19,
};

type TargetKey = "btn" | "name" | "phone" | "service" | "message" | "submit";

function Field({
  label,
  value,
  focused,
  boxRef,
}: {
  label: string;
  value: string;
  focused: boolean;
  boxRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div>
      <p className="text-[0.55rem] font-semibold uppercase tracking-[0.1em] text-sage">{label}</p>
      <div
        ref={boxRef}
        className="relative mt-0.5 flex h-6 items-center rounded-md border border-line bg-white/[0.03] px-2 text-[0.72rem] text-ink"
      >
        <span
          aria-hidden
          className={clsx(
            "pointer-events-none absolute inset-0 rounded-md border border-emerald/70 transition-opacity duration-200",
            focused ? "opacity-100" : "opacity-0"
          )}
        />
        <span className="relative truncate">{value}</span>
        {focused ? (
          <span className="relative ml-0.5 inline-block h-2.5 w-px animate-pulse bg-mint" />
        ) : null}
      </div>
    </div>
  );
}

export function WebsiteLeadDemo({
  paused = false,
  speed = 1,
  scale = 1,
}: {
  paused?: boolean;
  speed?: number;
  /** Set when a parent scales this demo, so the cursor stays on target. */
  scale?: number;
}) {
  const { ref, inView } = useOnScreen<HTMLDivElement>();
  const { beat, cycle } = useStory(STEPS, inView, paused, speed);
  const reduce = useReducedMotion();

  const wrapRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const serviceRef = useRef<HTMLDivElement>(null);
  const messageRef = useRef<HTMLDivElement>(null);
  const submitRef = useRef<HTMLDivElement>(null);

  const [pos, setPos] = useState<Record<TargetKey, { x: number; y: number }> | null>(null);

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const base = wrap.getBoundingClientRect();
    const refs: Record<TargetKey, React.RefObject<HTMLDivElement | null>> = {
      btn: btnRef,
      name: nameRef,
      phone: phoneRef,
      service: serviceRef,
      message: messageRef,
      submit: submitRef,
    };
    const next = {} as Record<TargetKey, { x: number; y: number }>;
    (Object.keys(refs) as TargetKey[]).forEach((key) => {
      const el = refs[key].current;
      if (!el) return;
      const b = el.getBoundingClientRect();
      // Screen pixels divided by the parent scale gives layout pixels.
      next[key] = {
        x: (b.left - base.left + b.width / 2) / scale,
        y: (b.top - base.top + b.height / 2) / scale,
      };
    });
    setPos(next);
  }, [scale]);

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener("resize", onResize);
    const wrap = wrapRef.current;
    const ro = wrap && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (wrap && ro) ro.observe(wrap);
    if (document.fonts?.ready) document.fonts.ready.then(measure).catch(() => {});
    return () => {
      window.removeEventListener("resize", onResize);
      ro?.disconnect();
    };
  }, [measure]);

  // The form mounts on its own beat; measure after it paints.
  useEffect(() => {
    if (beat < B.open) return;
    const id = window.requestAnimationFrame(measure);
    return () => window.cancelAnimationFrame(id);
  }, [beat, measure]);

  const formOpen = beat >= B.open;
  const sent = beat >= B.thanks;
  const phoneOn = beat >= B.phoneOn;
  const crmOn = beat >= B.crmOn;

  const typedName = useTypewriter({
    text: LEAD.name,
    beat,
    startBeat: B.typeName,
    active: inView,
    paused,
  });
  const typedPhone = useTypewriter({
    text: LEAD.phone,
    beat,
    startBeat: B.typePhone,
    active: inView,
    paused,
  });
  const typedMessage = useTypewriter({
    text: LEAD.message,
    beat,
    startBeat: B.typeMessage,
    active: inView,
    paused,
  });

  const cursor = ((): { key: TargetKey; visible: boolean } => {
    if (beat < B.toBtn) return { key: "btn", visible: false };
    if (beat <= B.press) return { key: "btn", visible: true };
    if (beat < B.toName) return { key: "btn", visible: false };
    if (beat <= B.typeName) return { key: "name", visible: true };
    if (beat <= B.typePhone) return { key: "phone", visible: true };
    if (beat <= B.pick) return { key: "service", visible: true };
    if (beat <= B.typeMessage) return { key: "message", visible: true };
    if (beat <= B.submit) return { key: "submit", visible: true };
    return { key: "submit", visible: false };
  })();

  const cursorPos = pos?.[cursor.key];
  const pressing = beat === B.press || beat === B.submit;
  const pulsing = beat === B.toPhone2 || beat === B.toCrm;
  const activeLabel = crmOn ? 2 : phoneOn ? 1 : 0;

  return (
    <div ref={ref}>
      <DemoFade cycle={cycle}>
        <DemoHead title="No quote request goes unseen." labels={LABELS} activeLabel={activeLabel} />

        <div ref={wrapRef} className="relative">
          {/* ---------- Mock website ---------- */}
          <div className="relative h-[21.5rem] overflow-hidden rounded-2xl border border-line bg-[#0b1510]">
            <div className="flex items-center gap-2 border-b border-line/80 bg-[#0a120e] px-3 py-1.5">
              <span className="flex gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#33513f]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#33513f]" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#33513f]" />
              </span>
              <div className="mx-auto flex w-full max-w-[14rem] items-center gap-1.5 rounded-md border border-line/80 bg-white/[0.03] px-2 py-0.5">
                <Globe size={9} className="text-sage" />
                <span className="text-[0.58rem] text-muted">yourbusiness.com</span>
              </div>
            </div>

            <div className="space-y-2.5 p-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="grid h-5 w-5 place-items-center rounded-md bg-emerald/15 text-emerald">
                    <Wrench size={11} />
                  </span>
                  <span className="text-[0.76rem] font-semibold text-ink">Your Business</span>
                </div>
                <span className="hidden text-[0.58rem] text-muted sm:block">Home services</span>
              </div>

              <div>
                <p className="font-display text-[1rem] font-extrabold leading-tight text-ink sm:text-[1.12rem]">
                  Reliable home repairs, done right.
                </p>
                <p className="mt-1 text-[0.64rem] leading-snug text-muted">
                  Clear pricing, tidy job sites, local crews.
                </p>
              </div>

              <div ref={btnRef} className="relative inline-flex">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald px-3 py-1.5 text-[0.7rem] font-bold text-[#04170e]">
                  Get a Free Quote <ArrowRight size={11} />
                </span>
                <span
                  aria-hidden
                  className={clsx(
                    "pointer-events-none absolute inset-0 rounded-full border-2 border-mint transition-opacity duration-200",
                    beat >= B.press && beat < B.open ? "opacity-100" : "opacity-0"
                  )}
                />
              </div>

              <div className="flex items-center gap-3 border-t border-line/60 pt-2 text-[0.55rem] text-muted">
                <span className="flex items-center gap-1">
                  <Check size={9} className="text-emerald" /> Licensed
                </span>
                <span className="flex items-center gap-1">
                  <Check size={9} className="text-emerald" /> Insured
                </span>
                <span className="flex items-center gap-1">
                  <Check size={9} className="text-emerald" /> Local
                </span>
              </div>
            </div>

            {/* ---------- Quote form (stays open with typed values) ---------- */}
            {formOpen ? (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, ease: DEMO_EASE }}
                className="absolute inset-0 flex items-center justify-center bg-[#0b1510] px-3 pb-5 pt-3"
              >
                <div className="w-full max-w-[19rem] rounded-xl border border-line bg-[#0d1712] p-2.5 shadow-panel">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.78rem] font-semibold text-ink">Request a quote</p>
                    <span className="text-[0.52rem] text-muted">Step 1 of 1</span>
                  </div>

                  <div
                    className={clsx(
                      "mt-1.5 flex items-center gap-1 rounded-md border px-2 py-1 text-[0.58rem] font-semibold transition-[opacity,transform] duration-300",
                      sent
                        ? "translate-y-0 border-emerald/40 bg-emerald/10 text-mint opacity-100"
                        : "-translate-y-1 border-transparent opacity-0"
                    )}
                  >
                    <Check size={10} strokeWidth={3} /> Sent — we&apos;ll call you shortly
                  </div>

                  <div className="mt-1.5 space-y-1">
                    <Field
                      label="Name"
                      value={typedName}
                      focused={beat >= B.toName && beat < B.toPhone}
                      boxRef={nameRef}
                    />
                    <Field
                      label="Phone"
                      value={typedPhone}
                      focused={beat >= B.toPhone && beat < B.toService}
                      boxRef={phoneRef}
                    />
                    <Field
                      label="Service"
                      value={beat >= B.pick ? LEAD.service : ""}
                      focused={beat >= B.toService && beat < B.toMessage}
                      boxRef={serviceRef}
                    />
                    <Field
                      label="Message"
                      value={typedMessage}
                      focused={beat >= B.toMessage && beat < B.toSubmit}
                      boxRef={messageRef}
                    />
                  </div>

                  <div
                    ref={submitRef}
                    className="relative mt-1.5 flex items-center justify-center gap-1.5 rounded-md bg-emerald py-1.5 text-[0.7rem] font-bold text-[#04170e]"
                  >
                    {sent ? "Request sent" : "Send request"}
                    {sent ? <Check size={11} strokeWidth={3} /> : null}
                    <span
                      aria-hidden
                      className={clsx(
                        "pointer-events-none absolute inset-0 rounded-md border-2 border-mint transition-opacity duration-200",
                        beat >= B.submit && !sent ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </div>
                </div>
              </motion.div>
            ) : null}
          </div>

          {/* ---------- Connector: the lead travels to the owner ---------- */}
          <div className="relative flex h-7 items-center justify-center">
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-px bg-line" />
            <motion.span
              aria-hidden
              animate={
                pulsing
                  ? { opacity: [0, 1, 1, 0], y: [-8, 6] }
                  : { opacity: 0, y: -8 }
              }
              transition={{ duration: 0.6, ease: DEMO_EASE }}
              className="absolute left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-emerald"
            />
            <span className="relative bg-[#0d1712] px-2 text-[0.52rem] font-semibold uppercase tracking-[0.12em] text-sage">
              Lead sent
            </span>
          </div>

          {/* ---------- Owner side: phone + CRM ---------- */}
          <div className="grid grid-cols-2 gap-2.5">
            <div
              className={clsx(
                "rounded-2xl border bg-[#0d1712] p-2 transition-[border-color,transform] duration-500 ease-out",
                phoneOn ? "scale-100 border-emerald/40" : "scale-[0.98] border-line"
              )}
            >
              <p className="px-0.5 text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-sage">
                Your phone
              </p>
              <div className="relative mt-1 h-[6.4rem] rounded-lg border border-line/60 bg-[#0a120e]">
                <div
                  className={clsx(
                    "absolute inset-0 flex flex-col items-center justify-center p-2 text-center transition-opacity duration-300",
                    phoneOn ? "pointer-events-none opacity-0" : "opacity-100"
                  )}
                >
                  <MessageSquare size={12} className="text-sage" />
                  <p className="mt-1 text-[0.55rem] text-muted">No new messages</p>
                </div>
                <div
                  className={clsx(
                    "absolute inset-0 flex flex-col justify-center p-2 transition-[opacity,transform] duration-500 ease-out",
                    phoneOn ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                  )}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="grid h-4 w-4 place-items-center rounded bg-emerald/15 text-emerald">
                      <MessageSquare size={9} />
                    </span>
                    <p className="text-[0.55rem] font-semibold text-ink">New quote request</p>
                  </div>
                  <p className="mt-1 text-[0.66rem] font-semibold text-ink">{LEAD.name}</p>
                  <p className="text-[0.58rem] text-muted">{LEAD.service}</p>
                  <p className="text-[0.58rem] text-mint">{LEAD.phone}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[0.5rem] text-sage">
                    <CheckCheck size={9} /> Just now
                  </p>
                </div>
              </div>
            </div>

            <div
              className={clsx(
                "rounded-2xl border bg-[#0d1712] p-2 transition-[border-color,transform] duration-500 ease-out",
                crmOn ? "scale-100 border-emerald/40" : "scale-[0.98] border-line"
              )}
            >
              <div className="flex items-center justify-between px-0.5">
                <p className="text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-sage">
                  New leads
                </p>
                <span className="rounded-full bg-emerald/15 px-1.5 text-[0.48rem] font-semibold text-mint">
                  CRM
                </span>
              </div>
              <div className="relative mt-1 h-[6.4rem] rounded-lg border border-line/60 bg-[#0a120e]">
                <div
                  className={clsx(
                    "absolute inset-0 flex items-center justify-center p-2 text-center transition-opacity duration-300",
                    crmOn ? "pointer-events-none opacity-0" : "opacity-100"
                  )}
                >
                  <p className="text-[0.55rem] text-muted">No new leads yet</p>
                </div>
                <div
                  className={clsx(
                    "absolute inset-0 flex flex-col justify-center rounded-md border border-emerald/40 bg-emerald/[0.08] px-2 transition-[opacity,transform] duration-500 ease-out",
                    crmOn ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0"
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[0.64rem] font-semibold text-ink">{LEAD.name}</p>
                    <span className="rounded-full bg-emerald/20 px-1.5 text-[0.45rem] font-bold uppercase tracking-[0.06em] text-mint">
                      New
                    </span>
                  </div>
                  <p className="text-[0.56rem] text-muted">{LEAD.service}</p>
                  <p className="text-[0.56rem] text-mint">{LEAD.phone}</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[0.5rem] text-sage">
                    <BadgeCheck size={9} /> Follow-up scheduled
                  </p>
                </div>
              </div>
            </div>
          </div>

          <ResultLine show={beat >= B.result}>
            <Phone size={12} /> Every quote request reaches you.
          </ResultLine>

          {/* Cursor: position comes from measured element centres */}
          {!reduce && cursorPos ? (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 z-30 text-mint"
              initial={false}
              animate={{
                x: cursorPos.x,
                y: cursorPos.y,
                opacity: cursor.visible ? 1 : 0,
                scale: pressing ? 0.82 : 1,
              }}
              transition={{ duration: 0.45, ease: DEMO_EASE }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M5 3l14 8-6.5 1.6L9 20z" />
              </svg>
              {pressing ? (
                <span className="absolute -left-2 -top-2 h-7 w-7 animate-ping rounded-full border border-mint/60" />
              ) : null}
            </motion.div>
          ) : null}
        </div>
      </DemoFade>
    </div>
  );
}
