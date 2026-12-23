import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, Clock, MapPin } from "lucide-react";
import { FaqList } from "@/components/FaqList";
import { FinalCta } from "@/components/home/Sections";
import { BookButton } from "@/components/booking/Booking";
import { Reveal } from "@/components/ui/Reveal";
import type { Article } from "@/lib/articles";
import { articleBySlug } from "@/lib/articles";
import { site } from "@/lib/content";

/** Turns [label](/href) into a link and **text** into emphasis. */
export function inline(text: string) {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  const parts: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    if (match[1] && match[2]) {
      parts.push(
        <Link
          key={key++}
          href={match[2]}
          className="font-medium text-mint underline decoration-emerald/40 underline-offset-4 transition-colors hover:text-white"
        >
          {match[1]}
        </Link>,
      );
    } else if (match[3]) {
      parts.push(
        <strong key={key++} className="font-semibold text-ink">
          {match[3]}
        </strong>,
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

function formatDate(value: string) {
  return new Date(`${value}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function ArticleView({ article }: { article: Article }) {
  const related = article.related
    .map((slug) => articleBySlug.get(slug))
    .filter((item): item is Article => Boolean(item));

  return (
    <>
      <section className="relative overflow-hidden border-b border-line/60">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-40 left-1/2 h-[24rem] w-[38rem] -translate-x-1/2 rounded-full bg-emerald/[0.09] blur-[110px]" />
          <div className="absolute inset-0 opacity-[0.12] panel-grid fade-bottom" />
        </div>
        <div className="wrap relative py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="text-[0.78rem] text-muted">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link href="/blog" className="hover:text-ink">
                  Blog
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li className="text-ink">{article.trade}</li>
            </ol>
          </nav>

          <Reveal>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Link href={article.marketHref} className="chip hover:text-mint">
                <MapPin size={12} className="text-emerald" />
                {article.market}
              </Link>
              <Link href={article.tradeHref} className="chip hover:text-mint">
                {article.trade}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="h2 mt-4 max-w-3xl text-balance">{article.h1}</h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="lead mt-4 max-w-2xl text-pretty">{article.dek}</p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.8rem] text-muted">
              <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={13} className="text-emerald" /> {article.readMinutes} min read
              </span>
              <span>By {site.name}</span>
              <div className="w-full sm:ml-auto sm:w-auto">
                <BookButton size="sm" />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-[1.55fr_0.75fr] lg:gap-16">
          <article>
            <Reveal>
              <div className="rounded-2xl border border-emerald/25 bg-emerald/[0.06] p-5 sm:p-6">
                <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-sage">
                  The short version
                </h2>
                <ul className="mt-3 space-y-2.5">
                  {article.takeaways.map((item) => (
                    <li key={item} className="flex gap-2.5 text-[0.92rem] leading-[1.55] text-muted">
                      <Check size={15} className="mt-1 shrink-0 text-emerald" />
                      <span>{inline(item)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="mt-10 space-y-10">
              {article.sections.map((section, i) => (
                <Reveal key={section.id} as="section">
                  <section id={section.id} className="scroll-mt-32">
                    <h2 className="h3">
                      <span className="mr-2 text-[0.8rem] font-semibold text-emerald">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {section.h2}
                    </h2>
                    {section.paras?.map((para) => (
                      <p key={para.slice(0, 40)} className="mt-3 text-[0.98rem] leading-[1.7] text-muted">
                        {inline(para)}
                      </p>
                    ))}
                    {section.bullets ? (
                      <ul className="mt-4 space-y-2.5 border-l border-line/80 pl-5">
                        {section.bullets.map((item) => (
                          <li
                            key={item}
                            className="relative text-[0.95rem] leading-[1.65] text-muted before:absolute before:-left-[1.35rem] before:top-[0.62em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-emerald/70"
                          >
                            {inline(item)}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                </Reveal>
              ))}
            </div>

            {article.faqs.length > 0 ? (
              <div className="mt-12">
                <h2 className="h3">Questions we get</h2>
                <div className="mt-5">
                  <FaqList
                    items={article.faqs.map((faq) => ({ ...faq, group: "Blog post" }))}
                    defaultOpen={0}
                  />
                </div>
              </div>
            ) : null}

            <div className="mt-12 rounded-2xl border border-line bg-card/60 p-5 sm:p-6">
              <h2 className="h3">Sources</h2>
              <p className="mt-2 text-[0.85rem] leading-[1.6] text-muted">
                Local figures and rules in this blog post come from these pages. Dates are normals
                and averages, not forecasts.
              </p>
              <ol className="mt-4 space-y-3">
                {article.sources.map((source, i) => (
                  <li key={source.url + i} className="flex gap-3 text-[0.88rem] leading-[1.6]">
                    <span className="font-semibold text-emerald">{i + 1}.</span>
                    <span className="text-muted">
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-mint underline decoration-emerald/40 underline-offset-4 hover:text-white"
                      >
                        {source.label}
                      </a>{" "}
                      — {source.publisher}
                      <ArrowUpRight size={12} className="ml-1 inline-block text-muted" />
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10 rounded-2xl border border-line bg-card/50 p-5 sm:p-6">
              <p className="text-[0.9rem] leading-[1.65] text-muted">
                {site.name} works remotely with contractors and home-service businesses across the
                United States. We do not have an office in {article.market}, and we do not claim
                one. We build the website, the local pages, the content and the follow-up that help
                nearby customers find and contact you.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <BookButton size="sm" label="Book a Free 15-Minute Call" />
                <Link href="/pricing" className="link-arrow">
                  See the $297 plan <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            {related.length > 0 ? (
              <div className="mt-12">
                <h2 className="h3">Keep reading</h2>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {related.map((item) => (
                    <Link
                      key={item.slug}
                      href={`/blog/${item.slug}`}
                      className="card card-hover group p-5"
                    >
                      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-sage">
                        {item.trade} · {item.market}
                      </span>
                      <span className="mt-2 block text-[0.98rem] font-semibold leading-snug text-ink">
                        {item.h1}
                      </span>
                      <span className="mt-2 block text-[0.85rem] leading-[1.55] text-muted">
                        {item.dek}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </article>

          <aside className="lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl border border-line bg-card/50 p-5">
              <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-muted">
                On this page
              </h2>
              <ol className="mt-3 space-y-2">
                {article.sections.map((section, i) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="flex gap-2 text-[0.82rem] leading-snug text-muted transition-colors hover:text-mint"
                    >
                      <span className="text-sage">{String(i + 1).padStart(2, "0")}</span>
                      {section.h2}
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-4 rounded-2xl border border-line bg-card/50 p-5">
              <h2 className="text-[0.95rem] font-semibold text-ink">Related pages</h2>
              <ul className="mt-3 space-y-2.5">
                {article.relatedPages.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-[0.86rem] text-muted transition-colors hover:text-mint"
                    >
                      {link.label} <ArrowRight size={12} />
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1.5 text-[0.86rem] text-muted transition-colors hover:text-mint"
                  >
                    All blog posts <ArrowRight size={12} />
                  </Link>
                </li>
              </ul>
            </div>

            <div className="mt-4 rounded-2xl border border-emerald/25 bg-emerald/[0.05] p-5">
              <p className="text-[0.88rem] leading-[1.6] text-muted">
                A 15-minute call covers your trade, your area and the plan. No setup fee, no long
                contract.
              </p>
              <div className="mt-4">
                <BookButton full size="sm" />
              </div>
            </div>
          </aside>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
