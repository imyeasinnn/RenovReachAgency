import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Contact form submissions.
 * 1. Writes every entry to data/contact-submissions.jsonl
 * 2. Sends it to LEAD_WEBHOOK_URL when that is set
 * 3. Emails it through Resend when RESEND_API_KEY and CONTACT_FROM_EMAIL are set
 */

type Payload = {
  name?: string;
  phone?: string;
  business?: string;
  message?: string;
  website?: string;
};

function usPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const ten = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return /^\d{10}$/.test(ten) ? ten : null;
}

export async function POST(request: Request) {
  let data: Payload;
  try {
    data = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, message: "The form could not be read." }, { status: 400 });
  }

  // Honeypot: accept silently so bots learn nothing.
  if ((data.website ?? "").trim().length > 0) {
    return NextResponse.json({ ok: true });
  }

  const name = (data.name ?? "").trim();
  const business = (data.business ?? "").trim();
  const message = (data.message ?? "").trim();
  const phone = usPhone((data.phone ?? "").trim());

  if (name.length < 2 || business.length < 2 || message.length < 2 || !phone) {
    return NextResponse.json(
      { ok: false, message: "Check your name, phone, business and message." },
      { status: 422 }
    );
  }

  const entry = {
    id: (globalThis.crypto?.randomUUID?.() ?? String(Date.now())),
    name,
    phone: `+1${phone}`,
    business,
    message,
    source: "renovreach.com/contact",
    submittedAt: new Date().toISOString(),
  };

  let saved = false;

  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "contact-submissions.jsonl"), JSON.stringify(entry) + "\n", "utf8");
    saved = true;
  } catch {
    /* fall through to the other destinations */
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(entry),
      });
      if (res.ok) saved = true;
    } catch {
      /* keep the local copy */
    }
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (apiKey && from) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from,
          to: [process.env.CONTACT_TO_EMAIL || "contact@renovreach.com"],
          subject: `Contact form — ${business}`,
          text: [
            `Name: ${name}`,
            `Phone: +1 ${phone}`,
            `Business: ${business}`,
            `Message: ${message}`,
            `Submitted: ${entry.submittedAt}`,
          ].join("\n"),
        }),
      });
      if (res.ok) saved = true;
    } catch {
      /* keep the local copy */
    }
  }

  if (!saved) {
    console.info("[renov-reach] contact form could not be stored", entry);
    return NextResponse.json(
      { ok: false, message: "We could not save your message. Please try again." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
