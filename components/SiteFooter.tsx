import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { Logo } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import { services, site } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="relative border-t border-line bg-[#060b09]">
      <div className="wrap grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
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
          <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-sage">
            Services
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

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-sage">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: "Pricing", href: "/pricing" },
                { label: "About", href: "/about" },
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
            <h3 className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-sage">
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
        <div className="wrap flex flex-col gap-3 pb-24 pt-6 text-[0.78rem] text-muted/80 sm:flex-row sm:items-center sm:justify-between lg:pb-6">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="max-w-xl text-pretty">
            Product and dashboard views shown on this site are illustrative simulations using
            fictional sample data, not live customer records.
          </p>
        </div>
      </div>
    </footer>
  );
}
