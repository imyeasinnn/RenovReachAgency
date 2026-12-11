import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

/**
 * Contact form submissions.
 *
 * 1. Checks the honeypot and a per-IP rate limit.
 * 2. Validates and cleans every field again on the server.
 * 3. Emails the entry with Resend (RESEND_API_KEY) to CONTACT_TO_EMAIL.
 * 4. Keeps a backup: a local JSONL copy where the disk is writable, and an
 *    optional webhook (CONTACT_BACKUP_WEBHOOK_URL or LEAD_WEBHOOK_URL) that can
 *    point at a Google Sheet, Airtable, a database or a CRM.
 *
 * Resend keeps its own log of every sent email in the dashboard, which is the
 * backup that always exists.
 */

export const dynamic = "force-dynamic";

// Private inbox only. Set CONTACT_TO_EMAIL in Vercel; never in frontend code.
const TO_EMAIL = process.env.CONTACT_TO_EMAIL?.trim() ?? "";
const FROM_EMAIL = (process.env.CONTACT_FROM_EMAIL || "Renov Reach <onboarding@resend.dev>").trim();

const RATE_LIMIT_MAX = 4;
const RATE_LIMIT_WINDOW_MS = 60_000;
const hits = new Map<string, number[]>();

type Field = "name" | "email" | "phone" | "business" | "message";

const LIMITS: Record<Field, number> = {
  name: 100,
  email: 200,
  phone: 30,
  business: 150,
  message: 4000,
};

/** Remove control characters, tags and extra spaces, then cap the length. */
function clean(value: unknown, max: number, multiline = false) {
  if (typeof value !== "string") return "";
  const control = multiline ? /[\u0000-\u0009\u000b-\u001f\u007f]/g : /[\u0000-\u001f\u007f]/g;
  return value
    .replace(control, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(multiline ? /[ \t]+/g : /\s+/g, " ")
    .trim()
    .slice(0, max);
}

function usPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const ten = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return /^\d{10}$/.test(ten) ? ten : null;
}

function isEmail(value: string) {
  return /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i.test(value) && value.length <= LIMITS.email;
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Simple sliding-window limit, per server instance. */
function overLimit(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < RATE_LIMIT_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_LIMIT_MAX;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function prettyDate(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/New_York",
  }).format(date);
}

/** Best effort: 127.0.0.1 in dev, a read-only /var/task on Vercel. */
async function keepLocalCopy(entry: unknown) {
  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "contact-submissions.jsonl"), JSON.stringify(entry) + "\n", "utf8");
    return true;
  } catch {
    return false;
  }
}

async function sendToWebhook(url: string, entry: unknown) {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
      redirect: "follow",
    });
    if (!res.ok) return false;
    const text = await res.text().catch(() => "");
    try {
      const data = JSON.parse(text) as { ok?: boolean };
      if (data && data.ok === false) return false;
    } catch {
      // A plain-text answer is fine.
    }
    return true;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let raw: Record<string, unknown>;
  try {
    raw = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "The form could not be read." }, { status: 400 });
  }

  // Honeypot: hidden from people, so a filled value means a bot. Accept quietly.
  if (clean(raw.website, 100).length > 0) {
    return NextResponse.json({ ok: true });
  }

  if (overLimit(clientIp(request))) {
    return NextResponse.json(
      { ok: false, message: "Too many messages from this connection. Please wait a minute." },
      { status: 429 }
    );
  }

  const name = clean(raw.name, LIMITS.name);
  const email = clean(raw.email, LIMITS.email).toLowerCase();
  const phoneRaw = clean(raw.phone, LIMITS.phone);
  const business = clean(raw.business, LIMITS.business);
  const message = clean(raw.message, LIMITS.message, true);
  const phone = usPhone(phoneRaw);
  const page = clean(raw.page, 500) || clean(request.headers.get("referer"), 500) || "renovreach.com/contact";

  const fields: Partial<Record<Field, string>> = {};
  if (name.length < 2) fields.name = "Enter your name.";
  if (!isEmail(email)) fields.email = "Enter a valid email address.";
  if (!phone) fields.phone = "Enter a 10-digit phone number.";
  if (business.length < 2) fields.business = "Enter your business name.";
  if (message.length < 2) fields.message = "Tell us what you would like to ask about.";

  if (Object.keys(fields).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Check the highlighted fields.", fields },
      { status: 422 }
    );
  }

  const now = new Date();
  const entry = {
    id: globalThis.crypto?.randomUUID?.() ?? String(now.getTime()),
    name,
    email,
    phone: `+1${phone}`,
    business,
    message,
    page,
    submittedAt: now.toISOString(),
  };

  await keepLocalCopy(entry);

  // A webhook can be the only delivery method. For example, a Google Apps
  // Script web app (scripts/google-apps-script.js) sends the message from your
  // own Gmail account, so no API key and no domain setup are needed.
  const webhook = process.env.CONTACT_BACKUP_WEBHOOK_URL || process.env.LEAD_WEBHOOK_URL;
  const webhookOk = webhook ? await sendToWebhook(webhook, entry) : false;

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    if (webhookOk) return NextResponse.json({ ok: true });
    console.error("[renov-reach] no delivery method is configured", entry.id);
    return NextResponse.json(
      { ok: false, message: "We could not send your message. Please try again shortly." },
      { status: 500 }
    );
  }

  if (!TO_EMAIL) {
    console.error("[renov-reach] CONTACT_TO_EMAIL is not set, the message was not emailed", entry.id);
    return NextResponse.json(
      { ok: false, message: "We could not send your message. Please try again shortly." },
      { status: 500 }
    );
  }

  const subject = `New RenovReach inquiry from ${name} — ${business}`;
  const lines = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${entry.phone}`,
    `Business name: ${business}`,
    "",
    "Message:",
    message,
    "",
    `Submitted: ${prettyDate(now)} (${entry.submittedAt})`,
    `Page: ${page}`,
  ];

  const rows: Array<[string, string]> = [
    ["Name", name],
    ["Email", email],
    ["Phone", entry.phone],
    ["Business name", business],
    ["Submitted", `${prettyDate(now)} (${entry.submittedAt})`],
    ["Page", page],
  ];

  const html = [
    '<div style="font-family:Inter,Segoe UI,Arial,sans-serif;font-size:15px;line-height:1.6;color:#111">',
    `<h2 style="margin:0 0 12px;font-size:18px">New RenovReach inquiry</h2>`,
    '<table cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin:0 0 16px">',
    ...rows.map(
      ([label, value]) =>
        `<tr><td style="padding:4px 16px 4px 0;color:#555;vertical-align:top">${escapeHtml(
          label
        )}</td><td style="padding:4px 0;font-weight:600">${escapeHtml(value)}</td></tr>`
    ),
    "</table>",
    '<p style="margin:0 0 4px;color:#555">Message</p>',
    `<p style="margin:0;white-space:pre-wrap">${escapeHtml(message)}</p>`,
    "</div>",
  ].join("");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM_EMAIL,
        to: [TO_EMAIL],
        reply_to: email,
        subject,
        text: lines.join("\n"),
        html,
      }),
    });

    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      console.error("[renov-reach] Resend rejected the message", res.status, detail.slice(0, 500));
      return NextResponse.json(
        { ok: false, message: "We could not send your message. Please try again shortly." },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("[renov-reach] Resend request failed", error);
    return NextResponse.json(
      { ok: false, message: "We could not send your message. Please try again shortly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
