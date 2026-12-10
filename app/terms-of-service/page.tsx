import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern use of the RenovReach website and the month-to-month $347 plan: what is included, what is not promised, and how cancellation works.",
  alternates: { canonical: "/terms-of-service" },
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
    id: "agreement",
    h: "1. Agreement to these terms",
    p: [
      "These Terms of Service are an agreement between you and RenovReach ([LEGAL ENTITY NAME, LLC]), a limited liability company registered in [STATE OF REGISTRATION] with its address at [US BUSINESS ADDRESS].",
      "They cover your use of renovreach.com and any service you buy from us. By using the website, sending an enquiry or subscribing to a plan, you agree to these terms. If you do not agree, do not use the website or the services.",
      "If you accept these terms for a business, you confirm that you are at least 18 years old and that you are allowed to bind that business.",
    ],
  },
  {
    id: "eligibility",
    h: "2. Eligibility",
    p: [
      "Our services are sold to businesses and are not intended for personal or household use. You must be at least 18 years old and acting for a business you own or are authorized to represent.",
      "You must give us accurate information about yourself and the business, including a valid business name, service area and contact details.",
    ],
  },
  {
    id: "services",
    h: "3. Services we provide",
    p: [
      "RenovReach provides one monthly plan that may include website design and development, hosting, local SEO and Google Business Profile work, weekly blog content, missed-call text-back, automated Google review requests, quote forms, an all-in-one inbox, CRM setup and website maintenance and support.",
      "The current list of inclusions is on the Pricing page at the time you subscribe. Anything marked as not included, such as paid ads, paid directory listings, custom software and on-site photography, is not part of the plan unless we agree to it in writing.",
      "We may improve, replace or retire individual features. If a change materially reduces what you pay for, we will tell you before your next billing date.",
    ],
  },
  {
    id: "client-responsibilities",
    h: "4. Your account and responsibilities",
    list: [
      "Give us the business information, photos, service areas, hours and approvals we need, and keep them current.",
      "Reply to requests for content approval, access or feedback so work is not delayed.",
      "Keep your account details secure and tell us promptly about any unauthorized use.",
      "Make sure any customer data you ask us to process was collected lawfully and that you have the right to contact those customers.",
      "Make sure logos, photographs and other material you supply do not infringe anyone else's rights.",
      "Keep ownership of your domain name, unless you ask us to manage it for you.",
    ],
  },
  {
    id: "fees",
    h: "5. Fees and payment",
    list: [
      "The plan is $347 per month with a $0 setup fee, unless we agree a different price in writing.",
      "The monthly fee includes SMS and calling usage for normal business use.",
      "The plan renews automatically each month on the date you started, until you cancel.",
      "Invoices are due on the date shown on the invoice. Payment is taken by card or another method we agree.",
      "If an invoice is more than 14 days overdue we may pause the services until it is paid.",
      "We may change the price with at least 30 days' written notice before your next billing date. If you do not accept the new price, you can cancel before it starts.",
      "Fees are stated in US dollars and do not include taxes we are required to charge.",
    ],
  },
  {
    id: "cancellation",
    h: "6. Cancellation",
    p: [
      "There is no long-term contract. The plan is month to month and you can cancel at any time by emailing contact@renovreach.com before your next billing date.",
      "When you cancel, the services continue to the end of the period you have already paid for and then stop. We do not refund part-months that have already started.",
      "After cancellation we make your content, customer records and data available for export for 30 days, then delete them. Your domain stays yours and we help with the transfer if you ask.",
    ],
  },
  {
    id: "client-content",
    h: "7. Client content and intellectual property",
    p: [
      "You keep ownership of your business name, logo, photographs, customer records, domain name and any other material you give us.",
      "You give us a licence to host, copy, resize, publish and display that material for as long as we provide the services, and to keep a copy for the export period after cancellation.",
      "We own the design system, code, templates, written frameworks and know-how we use to build your site. While your plan is active you have a licence to use the website we build for you. If you cancel, the licence to the design and code ends, but your content and domain remain yours.",
      "We may show the finished website in our portfolio and in proposals unless you ask us in writing not to.",
    ],
  },
  {
    id: "text-messaging",
    h: "8. Text messaging and compliance",
    p: [
      "Some plan features send text messages to your customers. You are responsible for how those messages are used.",
    ],
    list: [
      "Get consent before texting a customer. For marketing messages you need prior express written consent as the Telephone Consumer Protection Act (TCPA) requires. Keep a record of that consent.",
      "Honor opt-outs immediately. If a customer replies STOP or asks you to stop, do not text them again.",
      "Follow the CAN-SPAM Act and any state law that applies to your messages, including rules on identification and on when messages may be sent.",
      "Do not use the services for unsolicited bulk messaging, purchased lists or any message that is false or misleading.",
      "Message and data rates may apply to your customers. Message frequency depends on how you configure the automations.",
      "Carriers may filter, delay or block messages. We do not control carrier delivery and cannot guarantee that a message arrives.",
    ],
    p2: [
      "We may suspend messaging for a campaign that appears to break these rules or the rules of our messaging providers. If a carrier or platform blocks your number or account, we will help you resolve it but we are not responsible for the block.",
    ],
  },
  {
    id: "third-party",
    h: "9. Third-party platforms",
    p: [
      "The services depend on platforms we do not own, including Google Business Profile and Google reviews, Cal.com for booking, SMS and telephony carriers, Meta for Facebook and Instagram messages, and our hosting and CRM providers.",
      "We are not responsible for outages, policy changes, account restrictions, review removals or price changes made by those platforms. We confirm which integrations are live for your business before launch and we do not describe an integration as live until it is connected.",
      "Your use of a third-party platform is also governed by that platform's own terms.",
    ],
  },
  {
    id: "acceptable-use",
    h: "10. Acceptable use",
    p: ["You agree not to use the website or the services to:"],
    list: [
      "Break any law or regulation, or help anyone else do so.",
      "Send spam, or message people who have not agreed to hear from you.",
      "Publish content that is false, defamatory, hateful, obscene or infringing.",
      "Offer to buy, trade or incentivize reviews in a way that breaks Google's policies.",
      "Attempt to gain unauthorized access to our systems or another client's data.",
      "Copy, resell or sublicense the services without our written permission.",
    ],
  },
  {
    id: "no-guarantees",
    h: "11. No guarantee of rankings, leads or reviews",
    p: [
      "Search rankings, traffic, lead volume, conversion rates and review content depend on factors outside our control, including competition, platform algorithms, your responsiveness and customer behaviour.",
      "We do not guarantee a ranking position, a number of leads, revenue, or that any customer will leave a review, or that a review will be positive or stay published.",
      "Examples, screenshots and interface demonstrations on this website are explanatory only. They are not promises of results for your business.",
    ],
  },
  {
    id: "warranties",
    h: "12. Disclaimer of warranties",
    p: [
      "We provide the website and the services as they are and as available. To the fullest extent the law allows, we disclaim all implied warranties, including merchantability, fitness for a particular purpose and non-infringement.",
      "We do not warrant that the services will run without interruption or error, or that every defect will be corrected. We will use reasonable care and skill, and we will fix faults we are responsible for within a reasonable time.",
    ],
  },
  {
    id: "liability",
    h: "13. Limitation of liability",
    p: [
      "To the fullest extent the law allows, neither party is liable for indirect, incidental, special, consequential or punitive damages, or for lost profits, lost revenue, lost customers, lost data or business interruption.",
      "Our total liability for all claims connected with the services is limited to the total fees you paid us in the three months before the event that caused the claim.",
      "These limits do not apply to fraud, wilful misconduct, or anything else that cannot be limited by law.",
    ],
  },
  {
    id: "indemnification",
    h: "14. Indemnification",
    p: [
      "You agree to defend and indemnify RenovReach against claims, losses and reasonable legal costs that come from content or customer data you supplied, from messages you sent using the services, or from your breach of these terms or of a third-party platform's rules.",
      "We agree to indemnify you against claims that a design element we created for you infringes a third party's copyright, provided you told us how you intended to use it and you let us handle the defence.",
    ],
  },
  {
    id: "termination",
    h: "15. Suspension and termination",
    p: [
      "We may suspend or end the services if an invoice stays unpaid, if these terms are broken in a material way, or if we are asked to do something unlawful or against a platform's policies.",
      "Where it is practical, we will give you notice and a chance to fix the problem first. If we end the services for a reason that is not your fault, we refund the unused part of the current month.",
      "You may end the agreement at any time under section 6.",
    ],
  },
  {
    id: "disputes",
    h: "16. Dispute resolution and governing law",
    p: [
      "These terms are governed by the laws of the State of [STATE OF REGISTRATION], United States, without regard to its conflict-of-law rules. The federal laws of the United States apply where they override state law.",
      "Before starting a formal claim, email contact@renovreach.com with a description of the problem and the outcome you want. We will try to resolve it within 30 days.",
      "If we cannot resolve it, either party may bring a claim in the state or federal courts located in [STATE OF REGISTRATION], and both parties agree to that venue. Nothing in this section stops either party from asking a court for urgent relief, or limits a right you have under consumer law that cannot be waived.",
    ],
  },
  {
    id: "changes",
    h: "17. Changes to these terms",
    p: [
      "We may update these terms. The new version takes effect when we post it on this page with a new date. If a change materially affects an active client, we will give at least 30 days' notice by email.",
      "If you keep using the services after the new version takes effect, you accept it.",
    ],
  },
  {
    id: "general",
    h: "18. General",
    p: [
      "If any part of these terms is found unenforceable, the rest stays in force. A delay in enforcing a right is not a waiver of it.",
      "These terms, the Privacy Policy and the Pricing page at the time of purchase are the whole agreement between us on this subject.",
    ],
  },
  {
    id: "contact",
    h: "19. Contact",
    p: [
      "RenovReach ([LEGAL ENTITY NAME, LLC])",
      "[US BUSINESS ADDRESS]",
      "Email: contact@renovreach.com",
      "Put Terms in the subject line so your message reaches the right person. We reply within one business day.",
    ],
  },
];

const placeholders = [
  "[LEGAL ENTITY NAME, LLC]",
  "[STATE OF REGISTRATION]",
  "[US BUSINESS ADDRESS]",
  "[EFFECTIVE DATE]",
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        body="The commercial terms behind the monthly plan: what is included, what is not promised, and how cancellation works."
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
                  Questions about these terms:{" "}
                  <a href={`mailto:${site.email}`} className="font-medium text-mint hover:underline">
                    {site.email}
                  </a>
                  . See also our{" "}
                  <Link href="/privacy-policy" className="font-medium text-mint hover:underline">
                    Privacy Policy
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
