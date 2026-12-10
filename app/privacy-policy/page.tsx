import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How RenovReach collects, uses and protects personal information on renovreach.com and in the services we provide to client businesses.",
  alternates: { canonical: "/privacy-policy" },
};

type Section = {
  id: string;
  h: string;
  p?: string[];
  list?: string[];
  p2?: string[];
};

const sections: Section[] = [
  {
    id: "introduction",
    h: "1. Introduction",
    p: [
      "RenovReach ([LEGAL ENTITY NAME, LLC]) provides websites, local SEO, blog content, missed-call text-back, review requests, an all-in-one inbox, CRM and website maintenance to local service businesses in the United States.",
      "This Privacy Policy explains what personal information we collect, why we collect it, who we share it with, and the choices you have. It applies to renovreach.com and to the services we provide to our clients.",
      "If you do not agree with this policy, please do not use this website or our services.",
    ],
  },
  {
    id: "information-we-collect",
    h: "2. Information we collect",
    p: ["We collect information in four ways."],
    list: [
      "Information you give us: when you send our contact form we collect your name, phone number, business name and the message you write. If you email us we also receive your email address and anything you include.",
      "Booking information: when you book a call our scheduler (Cal.com) collects your name, email address, phone number if you give it, the time you choose and any notes you add.",
      "Technical and usage information: when you visit the site our hosting and analytics tools may record your IP address, browser and device type, the pages you view, the site you came from and a general location based on IP address.",
      "Client business information: when a business becomes a client we hold its business details, brand assets, service areas, and access details for the accounts we manage. We also process the contact details and message content of that client's customers when we run missed-call text-back, review requests, quote forms and the CRM inbox for that client.",
    ],
  },
  {
    id: "how-we-use",
    h: "3. How we use information",
    list: [
      "To reply to your enquiry, send you a quote and book or hold a call with you.",
      "To build, host, maintain and support websites and the systems connected to them.",
      "To run missed-call text-back, review requests and the inbox and CRM on behalf of a client, using that client's customer data.",
      "To keep records of work, invoices and payments for accounting and tax.",
      "To understand how the website is used so we can improve it.",
      "To protect the website and the services from spam, abuse, fraud and unauthorized access.",
      "To meet legal obligations and enforce our agreements.",
    ],
  },
  {
    id: "no-sale",
    h: "4. We do not sell personal information",
    p: [
      "We do not sell personal information, and we do not share it for cross-context behavioral advertising. We do not add people who contact us through this website to unrelated marketing lists.",
    ],
  },
  {
    id: "sharing",
    h: "5. Who we share information with",
    p: [
      "We share personal information only with providers that help us run our business, and only as much as they need. These providers may include:",
    ],
    list: [
      "Scheduling: Cal.com, for booking calls.",
      "Hosting and infrastructure: our website host, email host and cloud storage providers.",
      "Analytics: tools that show us aggregated traffic and page usage.",
      "Messaging and telephony: SMS, calling and review-request platforms used to deliver a client's messages.",
      "CRM and inbox platforms used to store conversations and client records.",
      "Professional advisers such as accountants and lawyers, where needed.",
    ],
    p2: [
      "These providers process information under their own contracts and privacy policies. Some of them may store data outside your state or outside the United States.",
      "We may also disclose information if the law requires it, if a court or regulator asks for it, to protect our rights or the safety of others, or as part of a merger or sale of the business.",
    ],
  },
  {
    id: "cookies",
    h: "6. Cookies and analytics",
    p: [
      "This website uses a small number of cookies and similar technologies. Strictly necessary cookies keep the site working and secure. Analytics cookies, where enabled, help us see which pages are used and how visitors arrive.",
      "You can block or delete cookies in your browser settings at any time. The site will still work. You can also use a browser extension that sends the Global Privacy Control signal; we treat that signal as a request to opt out of sharing for advertising, which we do not do anyway.",
      "If you book a call, Cal.com may set its own cookies inside the booking window. Those cookies are controlled by Cal.com.",
    ],
  },
  {
    id: "sms",
    h: "7. Text messages (SMS)",
    p: [
      "When you give us your phone number on our contact form, in an email or during a call, you agree that we may call or text you about your enquiry, your booking or your account. Message frequency varies. Message and data rates may apply.",
      "When a client uses missed-call text-back or review requests, messages are sent to the phone number that contacted that business. The client decides the wording and the hours. Replies and delivery status are stored in the client's inbox so the conversation can continue.",
      "You can opt out at any time by replying STOP to any message. Reply HELP for help, or email contact@renovreach.com. After you reply STOP we send no further messages unless you opt in again.",
      "No mobile information, including phone numbers and opt-in data, is shared with third parties or affiliates for marketing or promotional purposes. Sharing with service providers that help us deliver the messages, such as our SMS platform, is allowed and is limited to that purpose.",
    ],
  },
  {
    id: "retention",
    h: "8. How long we keep information",
    p: [
      "Enquiry and booking records are kept while the enquiry is active and for up to 24 months afterwards, so we can follow up and keep a record of what was discussed.",
      "Client business records are kept for the length of the engagement and then for as long as tax and accounting rules require.",
      "Client customer data is kept according to the client's instructions. On cancellation we make the data available for export for 30 days, then delete it.",
      "Server logs are kept for a short period, normally 90 days, for security and troubleshooting.",
    ],
  },
  {
    id: "security",
    h: "9. How we protect information",
    p: [
      "We use access controls, encrypted connections, password managers and reputable infrastructure providers. We limit who can see personal information and review access regularly.",
      "No system is completely secure. If a breach affects personal information, we will notify affected people and the relevant authorities as the law requires.",
    ],
  },
  {
    id: "california",
    h: "10. Your California privacy rights",
    p: [
      "If you live in California, the California Consumer Privacy Act as amended by the California Privacy Rights Act gives you the following rights.",
    ],
    list: [
      "Right to know: you can ask what categories of personal information we collected about you, where it came from, why we collected it, and who we shared it with.",
      "Right to access: you can ask for a copy of the specific pieces of personal information we hold about you.",
      "Right to delete: you can ask us to delete personal information we collected from you, subject to legal exceptions such as records we must keep for tax or to complete a transaction.",
      "Right to correct: you can ask us to correct information that is inaccurate.",
      "Right to opt out of sale or sharing: we do not sell personal information and we do not share it for cross-context behavioral advertising, so there is nothing to opt out of. You can still send us the request and we will confirm this in writing.",
      "Right to limit use of sensitive personal information: we do not collect sensitive personal information for any purpose beyond providing the service.",
      "Right to non-discrimination: we will not deny you service, charge you a different price or give you a lower level of service because you exercised a privacy right.",
    ],
    p2: [
      "To make a request, email contact@renovreach.com with the subject line Privacy Request. Tell us your name, the email address or phone number you used with us, and which right you want to use. We will confirm receipt within 10 business days and respond within 45 days, with one extension of 45 days where the law allows it.",
      "We must verify your identity before we act. We do this by matching the details in your request with the details we already hold. You may use an authorized agent, but we will still ask you to confirm the request directly.",
      "If your information was given to one of our clients, that client is responsible for it. Contact the client first. We will help the client respond.",
      "California residents may also contact the California Privacy Protection Agency or the California Attorney General about a privacy concern.",
    ],
  },
  {
    id: "other-states",
    h: "11. Other US state privacy rights",
    p: [
      "Residents of Virginia, Colorado, Connecticut, Utah, Texas, Oregon, Montana and other states with a consumer privacy law have similar rights. You can ask to confirm whether we process your personal information, to access it, to correct it, to delete it, to get a portable copy, and to opt out of targeted advertising, sale and certain profiling.",
    ],
    list: [
      "We do not sell personal information, we do not run targeted advertising, and we do not profile people in a way that produces legal or similarly significant effects.",
      "To use any of these rights, email contact@renovreach.com with the subject line Privacy Request. We respond within 45 days, or within the shorter period a particular state law requires.",
      "If we refuse a request, you can appeal by replying to our decision. If the appeal is refused, you can complain to your state attorney general.",
    ],
  },
  {
    id: "children",
    h: "12. Children's privacy",
    p: [
      "Our website and services are for businesses and are not directed to children. We do not knowingly collect personal information from anyone under 13. If you believe a child has given us personal information, email contact@renovreach.com and we will delete it.",
    ],
  },
  {
    id: "changes",
    h: "13. Changes to this policy",
    p: [
      "We may update this policy when our services or the law change. The revised version takes effect when we post it on this page with a new date. If a change is significant, we will also tell active clients by email.",
    ],
  },
  {
    id: "contact",
    h: "14. How to contact us",
    p: [
      "RenovReach ([LEGAL ENTITY NAME, LLC])",
      "[US BUSINESS ADDRESS]",
      "Email: contact@renovreach.com",
      "Questions about this policy can be sent to that address. Put Privacy in the subject line so the message reaches the right person.",
    ],
  },
];

const placeholders = [
  "[LEGAL ENTITY NAME, LLC]",
  "[STATE OF REGISTRATION]",
  "[US BUSINESS ADDRESS]",
  "[EFFECTIVE DATE]",
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        body="What we collect, why we collect it, and the choices you have."
      />
      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[0.32fr_0.68fr]">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <nav>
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
              Effective date: [EFFECTIVE DATE] · Last updated: [EFFECTIVE DATE]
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
                  {s.p2?.map((para) => (
                    <p key={para} className="mt-3 text-[0.9rem] leading-relaxed text-muted">
                      {para}
                    </p>
                  ))}
                </section>
              ))}

              <div className="rounded-2xl border border-line bg-card/50 p-5">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">
                  Information to complete before launch
                </p>
                <ul className="mt-3 space-y-1.5">
                  {placeholders.map((item) => (
                    <li key={item} className="font-mono text-[0.82rem] text-muted">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line bg-card/50 p-5">
                <p className="text-[0.85rem] leading-relaxed text-muted">
                  Privacy questions:{" "}
                  <a href={`mailto:${site.email}`} className="font-medium text-mint hover:underline">
                    {site.email}
                  </a>
                  . See also our{" "}
                  <Link href="/terms-of-service" className="font-medium text-mint hover:underline">
                    Terms of Service
                  </Link>
                  .
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
