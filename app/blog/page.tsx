import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { FinalCta } from "@/components/home/Sections";
import { Reveal } from "@/components/ui/Reveal";
import { publishedArticles } from "@/lib/articles";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contractor Marketing Articles by Trade and City",
  description:
    "Practical marketing guides for contractors: local SEO, Google Business Profile and lead follow-up for plumbers, HVAC, roofers and electricians.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: `${site.url}/blog`,
    title: "Contractor Marketing Articles by Trade and City | Renov Reach",
    description:
      "Practical marketing guides for contractors, written for one trade and one market at a time.",
    siteName: site.name,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Renov Reach contractor marketing guides" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contractor Marketing Articles by Trade and City",
    description: "Practical marketing guides for contractors, one trade and one market at a time.",
    images: ["/og.png"],
  },
};

const markets = ["Indianapolis, IN", "Laredo, TX", "El Paso, TX", "Corpus Christi, TX", "Enid, OK"];

function formatDate(value: string) {
  return new Date(`${value}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function BlogPage() {
  const list = [...publishedArticles].sort((a, b) => b.datePublished.localeCompare(a.datePublished));

  return (
    <>
      <PageHero
        eyebrow="Articles"
        title="Marketing guides for one trade and one market."
        body="No generic advice. Each guide covers the searches, the pages and the follow-up for a specific trade in a specific city."
      />

      <section className="section">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-[1.55fr_0.75fr] lg:gap-16">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h2 className="h3">{list.length} published guides</h2>
                <p className="text-[0.8rem] text-muted">New guides are added in batches.</p>
              </div>

              <div className="mt-6 space-y-3">
                {list.map((article, i) => (
                  <Reveal key={article.slug} delay={Math.min(i * 0.06, 0.3)}>
                    <Link href={`/blog/${article.slug}`} className="card card-hover group block p-6">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-sage">
                        <span>{article.market}</span>
                        <span aria-hidden className="text-line">
                          /
                        </span>
                        <span>{article.trade}</span>
                      </div>
                      <h3 className="mt-2 text-[1.12rem] font-semibold leading-snug text-ink">
                        {article.h1}
                      </h3>
                      <p className="mt-2 text-[0.9rem] leading-[1.6] text-muted">{article.dek}</p>
                      <div className="mt-4 flex items-center justify-between gap-4 text-[0.78rem] text-muted">
                        <span className="inline-flex items-center gap-3">
                          <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock size={12} className="text-emerald" /> {article.readMinutes} min
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold text-mint">
                          Read <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>

            <aside className="lg:sticky lg:top-32 lg:self-start">
              <div className="rounded-2xl border border-line bg-card/50 p-5">
                <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  Markets
                </h2>
                <ul className="mt-3 space-y-2">
                  {markets
                    .map((market) => ({
                      market,
                      count: list.filter((a) => a.market === market).length,
                    }))
                    .filter((item) => item.count > 0)
                    .map((item) => (
                      <li
                        key={item.market}
                        className="flex items-center justify-between gap-3 text-[0.85rem] text-muted"
                      >
                        <span>{item.market}</span>
                        <span className="text-[0.75rem] text-sage">{item.count}</span>
                      </li>
                    ))}
                </ul>
                <p className="mt-4 text-[0.8rem] leading-[1.6] text-muted">
                  We work remotely with trades in every state. The city guides use public local
                  data, not an office we do not have.
                </p>
              </div>

              <div className="mt-4 rounded-2xl border border-line bg-card/50 p-5">
                <h2 className="text-[0.95rem] font-semibold text-ink">Useful pages</h2>
                <ul className="mt-3 space-y-2.5">
                  {[
                    { label: "How local SEO works", href: "/local-seo-services" },
                    { label: "Contractor SEO", href: "/contractor-seo" },
                    { label: "Missed-call text-back", href: "/services#missed-call-text-back" },
                    { label: "The $297 plan", href: "/pricing" },
                  ].map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex items-center gap-1.5 text-[0.86rem] text-muted transition-colors hover:text-mint"
                      >
                        {link.label} <ArrowRight size={12} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
