"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import clsx from "clsx";
import { BookButton } from "@/components/booking/Booking";

type Values = {
  name: string;
  email: string;
  phone: string;
  business: string;
  businessType: string;
  message: string;
  website: string;
};

type Errors = Partial<Record<keyof Values, string>>;

const EMPTY: Values = {
  name: "",
  email: "",
  phone: "",
  business: "",
  businessType: "",
  message: "",
  website: "",
};

const BUSINESS_TYPES = [
  "Plumbing",
  "Electrical",
  "HVAC",
  "Roofing",
  "Remodeling",
  "Landscaping",
  "Cleaning or pest control",
  "Other home service",
];

// The one place the form endpoint lives. It is a Google Apps Script web app
// that emails the entry from your own Gmail account. Apps Script blocks the
// CORS preflight, so the form sends a plain form body and cannot read the
// answer.
const CONTACT_FORM_URL =
  "https://script.google.com/macros/s/AKfycbyOIbkR0OvfMgL6o420HBWvnEAIY42-_vRvZtGshueFdyrL3PKCH1qcLJUaVOX-aNjF/exec";

const SUCCESS_MESSAGE = "Thanks, we'll get back to you soon.";
const FAILURE_MESSAGE =
  "Something went wrong. Please try again or email contact@renovreach.com";

function formatUsPhone(value: string) {
  const digits = value.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "").slice(0, 10);
  if (digits.length === 0) return "";
  if (digits.length < 4) return `(${digits}`;
  if (digits.length < 7) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
}

function isEmail(value: string) {
  return /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i.test(value.trim());
}

export function ContactForm() {
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const update = (key: keyof Values, raw: string) => {
    const value = key === "phone" ? formatUsPhone(raw) : raw;
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => {
      if (!e[key]) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
    if (status === "error") setStatus("idle");
  };

  function validate(v: Values): Errors {
    const e: Errors = {};
    if (v.name.trim().length < 2) e.name = "Enter your name.";
    if (!isEmail(v.email)) e.email = "Enter a valid email address.";
    if (v.phone.replace(/\D/g, "").length !== 10) e.phone = "Enter a 10-digit phone number.";
    if (v.business.trim().length < 2) e.business = "Enter your business name.";
    if (!v.businessType) e.businessType = "Choose your business type.";
    if (v.message.trim().length < 2) e.message = "Tell us what you would like to ask about.";
    return e;
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    // Honeypot: hidden from people, filled by bots. Accept quietly, send nothing.
    if (values.website.trim().length > 0) {
      setStatus("sent");
      setValues(EMPTY);
      setErrors({});
      return;
    }

    try {
      const body = new FormData();
      body.append("name", values.name.trim());
      body.append("email", values.email.trim());
      body.append("phone", values.phone);
      body.append("business", values.business.trim());
      body.append("businessType", values.businessType);
      body.append("message", values.message.trim());

      // The answer is opaque, so a completed request is the only sign of success.
      await fetch(CONTACT_FORM_URL, { method: "POST", mode: "no-cors", body });

      setStatus("sent");
      setValues(EMPTY);
      setErrors({});
    } catch {
      setStatus("error");
      setErrorMessage(FAILURE_MESSAGE);
    }
  }

  return (
    <div className="rounded-3xl border border-line bg-card/60 p-6 sm:p-8">
      <h2 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">Send us a message</h2>
      <p className="mt-2 text-[0.95rem] leading-[1.6] text-muted">
        Tell us about your business and what you need. We reply within one business day.
      </p>

      {status === "sent" ? (
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-emerald/40 bg-emerald/10 p-3.5">
          <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-mint" />
          <p className="text-[0.9rem] font-medium leading-snug text-mint">{SUCCESS_MESSAGE}</p>
        </div>
      ) : null}

      {status === "error" ? (
        <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#7a3a2c] bg-[#2a1712] p-3.5">
          <AlertCircle size={16} className="mt-0.5 shrink-0 text-[#ffb4a4]" />
          <p className="text-[0.9rem] font-medium leading-snug text-[#ffb4a4]">{errorMessage}</p>
        </div>
      ) : null}

      <form onSubmit={onSubmit} noValidate className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field label="Name" htmlFor="contact-name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            className={clsx("field", errors.name && "border-[#7a3a2c]")}
            value={values.name}
            onChange={(e) => update("name", e.target.value)}
            autoComplete="name"
            aria-invalid={!!errors.name}
            maxLength={100}
            required
          />
        </Field>

        <Field label="Email" htmlFor="contact-email" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            className={clsx("field", errors.email && "border-[#7a3a2c]")}
            type="email"
            inputMode="email"
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            autoComplete="email"
            aria-invalid={!!errors.email}
            maxLength={200}
            required
          />
        </Field>

        <Field label="Phone number" htmlFor="contact-phone" error={errors.phone}>
          <input
            id="contact-phone"
            name="phone"
            className={clsx("field", errors.phone && "border-[#7a3a2c]")}
            type="tel"
            inputMode="tel"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            placeholder="(555) 010-0000"
            autoComplete="tel-national"
            aria-invalid={!!errors.phone}
            required
          />
        </Field>

        <Field label="Business name" htmlFor="contact-business" error={errors.business}>
          <input
            id="contact-business"
            name="business"
            className={clsx("field", errors.business && "border-[#7a3a2c]")}
            value={values.business}
            onChange={(e) => update("business", e.target.value)}
            autoComplete="organization"
            aria-invalid={!!errors.business}
            maxLength={150}
            required
          />
        </Field>

        <div className="sm:col-span-2">
          <Field label="Business type" htmlFor="contact-type" error={errors.businessType}>
            <select
              id="contact-type"
              name="businessType"
              className={clsx("field", errors.businessType && "border-[#7a3a2c]")}
              value={values.businessType}
              onChange={(e) => update("businessType", e.target.value)}
              aria-invalid={!!errors.businessType}
              required
            >
              <option value="">Choose your trade</option>
              {BUSINESS_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <div className="sm:col-span-2">
          <Field
            label="What would you like to contact us about?"
            htmlFor="contact-message"
            error={errors.message}
          >
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              className={clsx("field min-h-[7rem] resize-y", errors.message && "border-[#7a3a2c]")}
              value={values.message}
              onChange={(e) => update("message", e.target.value)}
              aria-invalid={!!errors.message}
              maxLength={4000}
              required
            />
          </Field>
        </div>

        {/* Honeypot: hidden from people, filled by bots. */}
        <div className="hidden" aria-hidden>
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <button
            type="submit"
            disabled={status === "loading"}
            aria-busy={status === "loading"}
            className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "loading" ? (
              <>
                <Loader2 size={16} className="animate-spin" /> Sending…
              </>
            ) : (
              <>
                Send message <Send size={15} />
              </>
            )}
          </button>
        </div>
      </form>

      <p className="mt-4 text-[0.8rem] leading-relaxed text-muted">
        Your details are used only to get back to you. See our{" "}
        <Link href="/privacy-policy" className="underline hover:text-mint">
          Privacy Policy
        </Link>
        .
      </p>

      <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-2 text-[0.88rem] text-muted">
        Prefer to talk?
        <BookButton size="sm" variant="ghost" arrow={false} />
      </p>

      <p className="mt-3 text-[0.8rem] leading-relaxed text-muted">
        Read our{" "}
        <Link href="/privacy-policy" className="underline hover:text-mint">
          Privacy Policy
        </Link>{" "}
        and{" "}
        <Link href="/terms-of-service" className="underline hover:text-mint">
          Terms of Service
        </Link>
        .
      </p>
    </div>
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
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-[#ff9c8a]">
          <AlertCircle size={12} /> {error}
        </p>
      ) : null}
    </div>
  );
}
