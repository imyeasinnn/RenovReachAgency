import { NextResponse } from "next/server";

type LeadPayload = {
  firstName?: string;
  phone?: string;
  business?: string;
};

function usMobile(value: string) {
  const digits = value.replace(/\D/g, "");
  const ten = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
  return /^\d{10}$/.test(ten) ? ten : null;
}

export async function POST(request: Request) {
  let data: LeadPayload;
  try {
    data = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "The form could not be read. Please try again." },
      { status: 400 }
    );
  }

  const firstName = (data.firstName ?? "").trim();
  const business = (data.business ?? "").trim();
  const phone = usMobile((data.phone ?? "").trim());

  if (firstName.length < 2 || business.length < 2 || !phone) {
    return NextResponse.json(
      { ok: false, message: "Check your name, mobile number and business name." },
      { status: 422 }
    );
  }

  const lead = {
    firstName,
    phone: `+1${phone}`,
    business,
    source: "renovreach.com",
    submittedAt: new Date().toISOString(),
  };

  // 1. Webhook first (CRM, Zapier, Make, Google Sheet, anything that takes JSON).
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (res.ok) return NextResponse.json({ ok: true, saved: true, via: "webhook" });
    } catch {
      /* fall through to email */
    }
  }

  // 2. Email fallback.
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (apiKey && from) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [process.env.CONTACT_TO_EMAIL || "contact@renovreach.com"],
          subject: `Call request — ${business}`,
          text: [
            `First name: ${firstName}`,
            `Mobile: +1 ${phone}`,
            `Business: ${business}`,
            `Submitted: ${lead.submittedAt}`,
          ].join("\n"),
        }),
      });
      if (res.ok) return NextResponse.json({ ok: true, saved: true, via: "email" });
    } catch {
      /* fall through to the error below */
    }
  }

  // No storage configured: keep the lead in the server log so it is not lost,
  // and let the client continue to the calendar.
  if (!webhook && !apiKey) {
    console.info("[renov-reach] lead (no webhook or email configured)", lead);
    return NextResponse.json({ ok: true, saved: false, reason: "unconfigured" });
  }

  return NextResponse.json(
    { ok: false, saved: false, message: "We could not save your details." },
    { status: 502 }
  );
}
