"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  ExternalLink,
  Loader2,
  X,
} from "lucide-react";
import clsx from "clsx";
import { site } from "@/lib/content";

const CAL_LINK = "https://cal.com/renov-reach/review";

type Lead = { firstName: string; phone: string; business: string };

type BookingApi = { open: () => void; close: () => void };

const BookingContext = createContext<BookingApi | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const api = useMemo(() => ({ open, close }), [open, close]);

  return (
    <BookingContext.Provider value={api}>
      {children}
      <BookingModal open={isOpen} onClose={close} />
    </BookingContext.Provider>
  );
}

export function BookButton({
  variant = "primary",
  size = "md",
  full = false,
  className,
  arrow = true,
}: {
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  full?: boolean;
  className?: string;
  arrow?: boolean;
}) {
  const { open } = useBooking();
  return (
    <button
      type="button"
      onClick={open}
      className={clsx(
        "btn",
        variant === "primary" ? "btn-primary" : "btn-ghost",
        size === "sm" && "btn-sm",
        full && "w-full",
        className
      )}
    >
      Book a Free Call
      {arrow && <ArrowRight size={16} />}
    </button>
  );
}

/* ------------------------------------------------------------------ modal */

function BookingModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState<"form" | "calendar" | "booked">("form");
  const [lead, setLead] = useState<Lead>({ firstName: "", phone: "", business: "" });
  const [saved, setSaved] = useState(true);
  const [saveError, setSaveError] = useState("");
  const panelRef = useRef<HTMLDivElement | null>(null);

  const handleClose = useCallback(() => {
    onClose();
    window.setTimeout(() => {
      setStep("form");
      setSaveError("");
      setSaved(true);
    }, 250);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, handleClose]);

  function onLeadSaved(values: Lead, ok: boolean, message = "") {
    setLead(values);
    setSaved(ok);
    setSaveError(ok ? "" : message);
    setStep("calendar");
  }

  const titles: Record<typeof step, { title: string; sub: string }> = {
    form: { title: "Book a Free Call", sub: "Three details, then pick a time." },
    calendar: { title: "Pick your time", sub: "Free 15-minute call. No pitch." },
    booked: { title: "You're booked. Talk soon.", sub: "A confirmation is on its way." },
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-label="Book a free call"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[94dvh] w-full max-w-[34rem] overflow-y-auto rounded-t-3xl border border-line bg-[#0c1511] p-5 pb-8 shadow-panel outline-none sm:rounded-3xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-sage">
                  Renov Reach
                </p>
                <h2 className="mt-1.5 font-display text-[1.35rem] font-bold leading-tight tracking-[-0.02em] text-ink">
                  {titles[step].title}
                </h2>
                <p className="mt-1 text-[0.88rem] leading-relaxed text-muted">
                  {titles[step].sub}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line bg-white/[0.03] text-muted transition-colors hover:text-ink"
                aria-label="Close booking"
              >
                <X size={16} />
              </button>
            </div>

            <div className="mt-5">
              {step === "form" && <LeadForm onDone={onLeadSaved} />}
              {step === "calendar" && (
                <CalendarStep
                  lead={lead}
                  saved={saved}
                  saveError={saveError}
                  onBooked={() => setStep("booked")}
                />
              )}
              {step === "booked" && <BookedStep onClose={handleClose} />}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* --------------------------------------------------------------- lead form */

type Errors = Partial<Record<keyof Lead, string>>;

function formatUsPhone(value: string) {
  const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").slice(0, 10);
  if (digits.length === 0) return "";
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function LeadForm({
  onDone,
}: {
  onDone: (values: Lead, saved: boolean, message?: string) => void;
}) {
  const [values, setValues] = useState<Lead>({ firstName: "", phone: "", business: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading">("idle");

  const update = (key: keyof Lead, raw: string) => {
    const value = key === "phone" ? formatUsPhone(raw) : raw;
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  };

  function validate(v: Lead): Errors {
    const e: Errors = {};
    if (v.firstName.trim().length < 2) e.firstName = "Enter your first name.";
    if (v.phone.replace(/\D/g, "").length !== 10) e.phone = "Enter a 10-digit US mobile number.";
    if (v.business.trim().length < 2) e.business = "Enter your business name.";
    return e;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("loading");
    const clean = { ...values, firstName: values.firstName.trim(), business: values.business.trim() };
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clean),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        saved?: boolean;
        message?: string;
      };
      if (res.ok && data.ok) {
        onDone(clean, data.saved !== false, data.message);
        return;
      }
      onDone(clean, false, data.message || "We could not save your details.");
    } catch {
      onDone(clean, false, "Your connection dropped before we could save your details.");
    } finally {
      setStatus("idle");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <Field label="First name" error={errors.firstName} htmlFor="lead-first-name">
        <input
          id="lead-first-name"
          className="field"
          value={values.firstName}
          onChange={(e) => update("firstName", e.target.value)}
          placeholder="Mike"
          autoComplete="given-name"
          autoFocus
          aria-invalid={!!errors.firstName}
        />
      </Field>

      <Field label="Mobile number" error={errors.phone} htmlFor="lead-phone">
        <input
          id="lead-phone"
          className="field"
          type="tel"
          inputMode="tel"
          value={values.phone}
          onChange={(e) => update("phone", e.target.value)}
          placeholder="(555) 010-0000"
          autoComplete="tel-national"
          aria-invalid={!!errors.phone}
        />
      </Field>

      <Field label="Business name" error={errors.business} htmlFor="lead-business">
        <input
          id="lead-business"
          className="field"
          value={values.business}
          onChange={(e) => update("business", e.target.value)}
          placeholder="Reach Plumbing"
          autoComplete="organization"
          aria-invalid={!!errors.business}
        />
      </Field>

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Saving…
          </>
        ) : (
          <>
            Book a Free Call <ArrowRight size={16} />
          </>
        )}
      </button>

      <p className="text-center text-[0.74rem] leading-relaxed text-muted/80">
        Free 15-minute call. We reply within one business day.
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  htmlFor,
  children,
}: {
  label: string;
  error?: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-[#ff9c8a]">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------- calendar */

function CalendarStep({
  lead,
  saved,
  saveError,
  onBooked,
}: {
  lead: Lead;
  saved: boolean;
  saveError: string;
  onBooked: () => void;
}) {
  const src = useMemo(() => {
    const params = new URLSearchParams({
      embed: "true",
      theme: "dark",
      layout: "month_view",
      name: lead.firstName,
      notes: `Mobile: ${lead.phone} · Business: ${lead.business}`,
    });
    return `${CAL_LINK}?${params.toString()}`;
  }, [lead]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (!/^https:\/\/([a-z0-9-]+\.)?cal\.com$/i.test(event.origin)) return;
      try {
        if (/booking_?success/i.test(JSON.stringify(event.data))) onBooked();
      } catch {
        /* ignore unreadable payloads */
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [onBooked]);

  return (
    <div>
      {!saved && (
        <div className="mb-4 rounded-xl border border-[#7a3a2c] bg-[#2a1712] p-3.5">
          <p className="flex items-start gap-1.5 text-[0.8rem] font-semibold leading-snug text-[#ffb4a4]">
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            {saveError || "We could not save your details."}
          </p>
          <p className="mt-1.5 text-[0.78rem] leading-relaxed text-[#e7c3b9]">
            The calendar still works. Or email{" "}
            <a href={`mailto:${site.email}`} className="font-semibold text-mint hover:underline">
              {site.email}
            </a>
            .
          </p>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border border-line bg-base2">
        <div className="flex items-center gap-2 border-b border-line px-3 py-2 text-[0.78rem] text-muted">
          <CalendarCheck size={14} className="text-emerald" />
          <span className="truncate">
            {lead.firstName} · {lead.business}
          </span>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex shrink-0 items-center gap-1 text-[0.74rem] font-semibold text-sage hover:text-mint"
          >
            Open <ExternalLink size={11} />
          </a>
        </div>
        <iframe
          title="Book a free call with Renov Reach"
          src={src}
          className="h-[26rem] w-full border-0 bg-base2 sm:h-[28rem]"
          loading="eager"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>

      <div className="mt-3 flex flex-col items-center gap-1 text-center">
        <button
          type="button"
          onClick={onBooked}
          className="text-[0.78rem] font-semibold text-sage underline decoration-line underline-offset-4 transition-colors hover:text-mint"
        >
          I have booked my slot
        </button>
        <a
          href={CAL_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[0.74rem] text-muted/80 underline decoration-line underline-offset-4 hover:text-muted"
        >
          Calendar not loading? Open it in a new tab
        </a>
      </div>
    </div>
  );
}

function BookedStep({ onClose }: { onClose: () => void }) {
  return (
    <div className="py-4 text-center">
      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald/20 text-mint">
        <CheckCircle2 size={28} />
      </span>
      <p className="mt-4 font-display text-[1.5rem] font-bold tracking-[-0.02em] text-ink">
        You&apos;re booked. Talk soon.
      </p>
      <p className="mx-auto mt-2 max-w-xs text-[0.88rem] leading-relaxed text-muted">
        Check your email for the calendar invite. Reply to it if you need to move the time.
      </p>
      <button type="button" onClick={onClose} className="btn btn-ghost mt-6">
        Close
      </button>
    </div>
  );
}
