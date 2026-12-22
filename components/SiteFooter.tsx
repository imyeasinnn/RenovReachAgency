import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import { services, site } from "@/lib/content";

const tradeLinks = [
  { label: "Contractor SEO", href: "/contractor-seo" },
  { label: "Contractor websites", href: "/website-design-for-contractors" },
  { label: "Plumber marketing", href: "/plumber-marketing" },
  { label: "HVAC marketing", href: "/hvac-marketing" },
  { label: "Electrician marketing", href: "/electrician-marketing" },
  { label: "Roofing marketing", href: "/roofing-company-marketing" },
  { label: "Local SEO", href: "/local-seo-services" },
  { label: "Home service marketing", href: "/home-service-business-marketing" },
];

const cityLinks = [
  { label: "Indianapolis, IN", href: "/seo-for-contractors-indianapolis" },
  { label: "Laredo, TX", href: "/seo-for-contractors-laredo" },
  { label: "El Paso, TX", href: "/seo-for-contractors-el-paso" },
  { label: "Corpus Christi, TX", href: "/seo-for-contractors-corpus-christi" },
  { label: "Enid, OK", href: "/seo-for-contractors-enid" },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line bg-[#060b09]">
      <div className="wrap grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_0.8fr] lg:gap-16">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-[0.95rem] leading-[1.6] text-muted">{site.tagline}</p>
          <div className="mt-6">
            <BookButton size="sm" />
          </div>
          <a
            href={`mailto:${site.email}`}
            className="mt-4 inline-flex items-center gap-2 text-[0.9rem] font-medium text-muted transition-colors hover:text-mint"
          >
            <Mail size={15} className="text-emerald" />
            {site.email}
          </a>
        </div>

        <div>
          <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
            The eight services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services#${s.slug}`}
                  className="text-[0.86rem] text-muted transition-colors hover:text-ink"
                >
                  {s.navTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-1">
          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Pricing", href: "/pricing" },
                { label: "About", href: "/about" },
                { label: "Articles", href: "/blog" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[0.86rem] text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-[0.86rem] text-muted transition-colors hover:text-ink"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="text-[0.86rem] text-muted transition-colors hover:text-ink"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-1 text-[0.86rem] text-muted transition-colors hover:text-ink"
                >
                  Email us <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="wrap grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
              Services by trade
            </h3>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {tradeLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[0.86rem] text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
              City pages
            </h3>
            <ul className="mt-4 space-y-2.5">
              {cityLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[0.86rem] text-muted transition-colors hover:text-ink"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="wrap flex flex-col gap-2 pb-6 pt-6 text-[0.78rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>Remote service provider for businesses across the United States.</p>
        </div>
      </div>
    </footer>
  );
}
