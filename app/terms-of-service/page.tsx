import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern use of the Renov Reach website and the monthly digital growth plan for local service businesses.",
  alternates: { canonical: "/terms-of-service" },
  robots: { index: false, follow: true },
};

const sections = [
  {
    id: "agreement",
    h: "1. Agreement",
    p: [
      "These terms govern your use of renovreach.com and the services provided by Renov Reach. By submitting an enquiry, subscribing to a plan, or using this website, you agree to these terms. If you are agreeing on behalf of a business, you confirm that you are authorized to do so.",
    ],
  },
  {
    id: "services",
    h: "2. Services",
    p: [
      "Renov Reach provides an integrated monthly service that may include website design and hosting, local SEO, content publishing, missed-call text automation, review requests, quote forms, CRM and inbox configuration, and ongoing website support.",
      "The specific inclusions are listed on the Pricing page at the time of subscription. Features that depend on third-party platforms are provided subject to those platforms' availability and terms.",
    ],
  },
  {
    id: "subscription",
    h: "3. Subscription and billing",
    list: [
      "The plan is $347 per month with a $0 setup fee unless a different written agreement applies.",
      "The plan runs month to month and renews automatically on the same date each month until cancelled.",
      "SMS and calling usage is included in the monthly plan. The plan is month to month, and you can cancel any time before your next billing date.",
      "Invoices are due on receipt. Services may be paused for accounts more than 14 days overdue.",
      "Prices may change with at least 30 days' written notice before your next billing date.",
    ],
  },
  {
    id: "client",
    h: "4. Your responsibilities",
    list: [
      "Provide accurate business information, service areas, hours and contact details, and keep us updated when they change.",
      "Respond to reasonable requests for content approval, access or feedback so work is not delayed.",
      "Ensure any customer data you ask us to process was collected lawfully and that messaging recipients have a legitimate relationship with your business.",
      "Do not ask us to send unsolicited bulk SMS, purchase reviews, or make claims that are false or misleading.",
      "Maintain ownership of your domain name unless you ask us to manage it for you.",
    ],
  },
  {
    id: "guarantees",
    h: "5. No guaranteed outcomes",
    p: [
      "Search rankings, traffic, lead volume, conversion rates and review content depend on factors outside our control, including competition, platform algorithms and customer behavior. We do not guarantee specific ranking positions, lead volumes, revenue outcomes, or positive reviews. Case examples, illustrations and interface demonstrations on this website are explanatory only and are not promises of results.",
    ],
  },
  {
    id: "thirdparty",
    h: "6. Third-party services",
    p: [
      "Some features rely on third-party platforms for hosting, SMS delivery, telephony, messaging channels and review links. We are not responsible for outages, policy changes, account restrictions or pricing changes imposed by those providers. Channel availability is confirmed for your business before launch, and we do not represent an integration as live unless it has been connected.",
    ],
  },
  {
    id: "ip",
    h: "7. Intellectual property",
    p: [
      "Website designs, code, written content and brand assets we create for you are licensed for your use while your plan is active. Business information, customer records and domain names belong to you. We may retain the right to reuse generic components, techniques and know-how that do not contain your confidential information.",
      "You are responsible for ensuring that logos, photographs and other materials you supply do not infringe third-party rights.",
    ],
  },
  {
    id: "data",
    h: "8. Data and privacy",
    p: [
      "Our handling of personal information is described in the Privacy Policy. For client customer data, you are the controller and we process that data on your instructions. On cancellation we will make customer records available for export for a reasonable period before deletion.",
    ],
  },
  {
    id: "term",
    h: "9. Term and cancellation",
    p: [
      "Either party may cancel with written notice before the next billing date. Fees already paid for the current period are not refunded. On cancellation, hosting, maintenance, automation management and content publishing stop at the end of the paid period. We will assist with exporting client data and discuss domain transfer where applicable.",
    ],
  },
  {
    id: "liability",
    h: "10. Limitation of liability",
    p: [
      "To the maximum extent permitted by law, Renov Reach is not liable for indirect, incidental, special or consequential damages, or for lost profits, lost revenue, lost data, or business interruption. Our total liability for any claim arising from the services is limited to the amount you paid us in the three months preceding the claim.",
    ],
  },
  {
    id: "termination",
    h: "11. Suspension and termination",
    p: [
      "We may suspend or terminate services if an account remains unpaid, if these terms are materially breached, or if we are asked to carry out activity that is unlawful or violates a third-party platform's policies. Where practical, we will give notice and an opportunity to remedy the issue.",
    ],
  },
  {
    id: "law",
    h: "12. Governing law and changes",
    p: [
      "These terms are governed by the laws of the jurisdiction in which Renov Reach is established, without regard to conflict-of-law rules. The specific jurisdiction must be confirmed with counsel before publication.",
      "We may update these terms by posting a revised version on this page. Continued use of the services after the effective date constitutes acceptance of the updated terms.",
    ],
  },
  {
    id: "contact",
    h: "13. Contact",
    p: [
      "Questions about these terms can be sent to contact@renovreach.com. Please include \"Terms\" in the subject line.",
    ],
  },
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
            <div className="rounded-2xl border border-[#7a5a24] bg-[#241a0c] p-4">
              <p className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[#f0c37a]">
                <AlertTriangle size={13} /> Provisional content
              </p>
              <p className="mt-2 text-[0.78rem] leading-relaxed text-[#e0cba8]">
                These terms are a working draft prepared for the website build. Governing
                jurisdiction, liability limits and consumer-law obligations must be reviewed by
                qualified counsel before publication.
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
                  Questions about these terms:{" "}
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
