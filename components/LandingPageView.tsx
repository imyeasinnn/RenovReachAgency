import Link from "next/link";
import { ArrowRight, Check, MapPin } from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { inline } from "@/components/ArticleView";
import { FinalCta } from "@/components/home/Sections";
import { BookButton } from "@/components/booking/Booking";
import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { planIncludes, site } from "@/lib/content";
import { publishedArticles } from "@/lib/articles";
import { cityPages, landingBySlug, servicePages, type LandingPage } from "@/lib/landing-pages";

function relatedLink(slug: string) {
  const page = landingBySlug.get(slug);
  return page ? { href: `/${page.slug}`, label: page.navLabel } : null;
}

// Trade pages that list the guides written for that trade.
const tradePageSlugs = new Set([
  "plumber-marketing",
  "hvac-marketing",
  "electrician-marketing",
  "roofing-company-marketing",
]);

export function LandingPageView({ page }: { page: LandingPage }) {
  const isCity = page.kind === "city";
  const otherPages = isCity ? servicePages : cityPages;
  const related = page.related.map(relatedLink).filter((item) => item !== null);
  const headingOther = isCity ? "Services" : "Cities we serve remotely";
  // Articles for this market or trade, so a city or trade page links to the
  // guides that answer the questions customers ask there. Nothing is listed
  // when no published guide matches yet.
  const guides = (
    isCity
      ? publishedArticles.filter((article) => article.market === page.navLabel)
      : tradePageSlugs.has(page.slug)
        ? publishedArticles.filter((article) => article.tradeHref === `/${page.slug}`)
        : []
  ).slice(0, 5);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[24rem] w-[38rem] -translate-x-1/2 rounded-full bg-emerald/[0.09] blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.12] panel-grid fade-bottom" />
        </div>
        <div className="wrap relative py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="text-[0.78rem] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href={isCity ? "/services#local-seo" : "/services"} className="hover:text-ink">
                  {isCity ? "Local SEO" : "Services"}
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-ink">{page.navLabel}</li>
            </ol>
          </nav>

          <Reveal>
            <span className="eyebrow mt-5 inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
              {page.eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="h2 mt-4 max-w-3xl text-balance">{page.h1}</h1>
          </Reveal>
          {page.intro.map((para, i) => (
            <Reveal key={i} delay={0.12 + i * 0.04}>
              <p className="lead mt-4 max-w-2xl text-pretty">{para}</p>
            </Reveal>
          ))}
          <Reveal delay={0.24}>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <BookButton label="Book a Free 15-Minute Call" />
              <Link href="/contact" className="btn btn-ghost">
                Send a message <ArrowRight size={15} />
              </Link>
            </div>
            <p className="mt-3 text-[0.85rem] text-muted">
              ${site.price}/month | ${site.setupFee} setup fee | No long-term contract
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="space-y-10">
            {page.sections.map((section) => (
              <div key={section.h2}>
                <Reveal>
                  <h2 className="h3 text-balance">{section.h2}</h2>
                </Reveal>
                {section.paras?.map((para, j) => (
                  <Reveal key={j} delay={0.06}>
                    <p className="mt-3 text-[0.98rem] leading-[1.7] text-muted">{inline(para)}</p>
                  </Reveal>
                ))}
                {section.bullets ? (
                  <Reveal delay={0.1}>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {section.bullets.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[0.93rem] text-ink">
                          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald/20 text-mint">
                            <Check size={10} strokeWidth={3} />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                ) : null}
              </div>
            ))}
          </div>

          <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl border border-emerald/25 bg-[#0f1e16] p-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-sage">
                The plan
              </p>
              <p className="mt-2 font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.03em] text-ink">
                ${site.price}
                <span className="ml-1 text-[0.9rem] font-medium tracking-normal text-muted">
                  /month
                </span>
              </p>
              <p className="mt-1.5 text-[0.85rem] text-muted">$0 setup fee. Month to month.</p>
              <ul className="mt-4 grid gap-2">
                {planIncludes.slice(0, 8).map((item) => (
                  <li key={item} className="flex items-start gap-2 text-[0.85rem] text-muted">
                    <Check size={12} className="mt-1 shrink-0 text-emerald" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <BookButton size="sm" full label="Book a Free 15-Minute Call" />
              </div>
              <p className="mt-3 text-center text-[0.76rem] text-muted">
                Or email{" "}
                <a href={`mailto:${site.email}`} className="underline hover:text-mint">
                  {site.email}
                </a>
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-card/60 p-6">
              <h2 className="text-[0.95rem] font-semibold text-ink">Related pages</h2>
              <ul className="mt-3 grid gap-2">
                {related.map((item) => (
                  <li key={item!.href}>
                    <Link
                      href={item!.href}
                      className="flex items-center justify-between gap-2 text-[0.88rem] text-muted transition-colors hover:text-ink"
                    >
                      {item!.label}
                      <ArrowRight size={13} className="text-sage" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-4 border-t border-line/70 pt-4">
                <Link href="/services" className="link-arrow text-[0.85rem]">
                  All services <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            {guides.length > 0 ? (
              <div className="rounded-2xl border border-line bg-card/60 p-6">
                <h2 className="text-[0.95rem] font-semibold text-ink">
                  {isCity ? "Guides for this market" : "Guides for this trade"}
                </h2>
                <ul className="mt-3 grid gap-2.5">
                  {guides.map((article) => (
                    <li key={article.slug}>
                      <Link
                        href={`/blog/${article.slug}`}
                        className="text-[0.86rem] leading-[1.5] text-muted transition-colors hover:text-ink"
                      >
                        {article.h1}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {isCity ? (
              <p className="rounded-2xl border border-dashed border-line p-4 text-[0.8rem] leading-[1.6] text-muted">
                <MapPin size={13} className="mr-1.5 inline text-sage" />
                Renov Reach is a remote service provider. We work with businesses across the United
                States and do not have an office in {page.eyebrow}.
              </p>
            ) : null}
          </aside>
        </div>
      </section>

      <section className="section border-y border-line/60 bg-base2/50">
        <div className="wrap grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <SectionHeading eyebrow="Questions" title="Answers before you book." />
          <Reveal delay={0.1}>
            <FaqList items={page.faqs.map((f) => ({ ...f, group: "Questions" }))} defaultOpen={0} />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading eyebrow={headingOther} title={isCity ? "The services behind every city page." : "More places we work."} />
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {otherPages.slice(0, 6).map((item, i) => (
              <Reveal key={item.slug} delay={(i % 3) * 0.06}>
                <Link
                  href={`/${item.slug}`}
                  className="flex h-full items-center justify-between gap-3 rounded-xl border border-line bg-card/60 px-4 py-3.5 text-[0.92rem] font-medium text-ink transition-colors hover:border-sage/40 hover:bg-[#1a2c22]"
                >
                  {item.navLabel}
                  <ArrowRight size={14} className="shrink-0 text-sage" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
