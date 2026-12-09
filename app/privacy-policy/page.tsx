import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Renov Reach collects, uses and protects information submitted through this website and through the services we provide to clients.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

const sections = [
  {
    id: "scope",
    h: "1. Scope of this policy",
    p: [
      "This policy explains how Renov Reach handles personal information collected through renovreach.com, through enquiries sent to contact@renovreach.com, and through the websites, forms, messaging and CRM systems we operate on behalf of client businesses.",
      "Where we operate a system for a client business, that business is the controller of its customer data and Renov Reach acts as a service provider processing that data on its instructions.",
    ],
  },
  {
    id: "collect",
    h: "2. Information we collect",
    p: ["We aim to collect only what is needed to respond to an enquiry or deliver the service."],
    list: [
      "Contact details you submit: name, business name, email address, phone number, website address, trade or business type.",
      "Enquiry content: the services you select and the message you write.",
      "Client service data: business information, service areas, brand assets and login details needed to manage a website or profile.",
      "End-customer data processed for clients: names, phone numbers, message content, call records and form submissions handled through the client's inbox and CRM.",
      "Technical data: standard server logs such as IP address, browser type and pages requested, used for security and reliability.",
    ],
  },
  {
    id: "use",
    h: "3. How we use information",
    list: [
      "To reply to enquiries and provide quotes or plan information.",
      "To build, host, maintain and improve client websites and connected systems.",
      "To operate missed-call text messaging, review requests, quote forms and the client inbox on a client's behalf.",
      "To meet legal, tax and accounting obligations.",
      "To protect the service against abuse, spam and unauthorized access.",
    ],
    p: [
      "We do not sell personal information. We do not add enquiry contacts to unrelated marketing lists.",
    ],
  },
  {
    id: "messaging",
    h: "4. SMS and messaging",
    p: [
      "Where a client uses missed-call text-back or review requests, messages are sent to the phone number that contacted the business. Message content, delivery status and replies are stored in the client's inbox so the conversation can be continued.",
      "Recipients can opt out of further messages by replying STOP where the messaging provider supports it, or by asking the business directly. Message and data rates may apply; carrier charges are separate from the Renov Reach subscription.",
    ],
  },
  {
    id: "sharing",
    h: "5. Service providers and sharing",
    p: [
      "We share information only with providers that help us run the service, and only as needed. These may include website hosting, cloud infrastructure, email delivery, SMS and telephony providers, analytics, and the CRM platform used to operate client inboxes.",
      "Some providers process data outside your country. Where required, transfers rely on appropriate contractual safeguards. We may also disclose information where legally required or to protect rights and safety.",
    ],
  },
  {
    id: "cookies",
    h: "6. Cookies and analytics",
    p: [
      "This website is designed to work without advertising cookies. If analytics are enabled, they are used in aggregate to understand which pages are useful. You can block cookies in your browser without losing access to the site.",
    ],
  },
  {
    id: "retention",
    h: "7. Retention",
    p: [
      "Enquiry records are kept while the enquiry is active and for a reasonable period afterwards for follow-up and record-keeping. Client service data is kept for the duration of the engagement and then for as long as needed to comply with legal obligations. Client customer data is retained according to the client's instructions and deleted or returned when the engagement ends.",
    ],
  },
  {
    id: "security",
    h: "8. Security",
    p: [
      "We use access controls, encrypted connections and reputable infrastructure providers. No system is perfectly secure, so we limit the data we collect and review access regularly. If a breach affects personal information, we will notify affected parties and regulators where required.",
    ],
  },
  {
    id: "rights",
    h: "9. Your choices and rights",
    p: [
      "Depending on where you live, you may have the right to request access to your personal information, correction, deletion, restriction, portability, or to object to certain processing. To make a request, email contact@renovreach.com with enough detail for us to identify the records. We respond within the timeframe required by applicable law.",
      "If your information was submitted to a client business, contact that business first; we will assist them in responding.",
    ],
  },
  {
    id: "children",
    h: "10. Children",
    p: [
      "Our services are intended for businesses. We do not knowingly collect personal information from children.",
    ],
  },
  {
    id: "changes",
    h: "11. Changes to this policy",
    p: [
      "We may update this policy as the service evolves. The effective date below will change, and material updates will be noted on this page.",
    ],
  },
  {
    id: "contact",
    h: "12. Contact",
    p: [
      "Questions about privacy can be sent to contact@renovreach.com. Please include \"Privacy\" in the subject line so the request is routed correctly.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        body="What we collect, why we collect it, and the choices you have. Written to be read, not to hide behind."
      />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.32fr_0.68fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl border border-[#7a5a24] bg-[#241a0c] p-4">
              <p className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#f0c37a]">
                <AlertTriangle size={13} /> Provisional content
              </p>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-[#e0cba8]">
                This policy is a working draft prepared for the website build. It must be reviewed
                by qualified legal counsel and adapted to the jurisdictions you actually operate in
                before publication.
              </p>
            </div>
            <nav className="mt-6 hidden lg:block">
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-sage">
                On this page
              </p>
              <ul className="mt-3 space-y-2">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="text-[0.78rem] leading-snug text-muted hover:text-mint"
                    >
                      {s.h}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="max-w-2xl">
            <p className="text-[0.8rem] text-muted">
              Effective date: 8 December 2026 · Last updated: 8 December 2026
            </p>
            <div className="mt-8 space-y-8">
              {sections.map((s) => (
                <section key={s.id} id={s.id} className="scroll-mt-28">
                  <h2 className="font-display text-[1.15rem] font-bold tracking-[-0.02em] text-ink">
                    {s.h}
                  </h2>
                  {s.p?.map((para) => (
                    <p key={para} className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                      {para}
                    </p>
                  ))}
                  {s.list && (
                    <ul className="mt-3 space-y-2">
                      {s.list.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-muted"
                        >
                          <span className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-emerald" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <div className="rounded-2xl border border-line bg-card/50 p-5">
                <p className="text-[0.85rem] leading-relaxed text-muted">
                  Privacy questions:{" "}
                  <a href={`mailto:${site.email}`} className="font-medium text-mint hover:underline">
                    {site.email}
                  </a>
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
