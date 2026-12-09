"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import { services } from "@/lib/content";
import clsx from "clsx";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="sticky top-0 z-50">
      <div className="border-b border-line/60 bg-[#060b09]">
        <div className="wrap flex items-center justify-center gap-2 py-2 text-center">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
          <p className="text-[0.74rem] font-medium tracking-[0.02em] text-muted">
            $347/m | No contract | Cancel any time
          </p>
        </div>
      </div>

      <header
        className={clsx(
          "border-b transition-colors duration-300",
          scrolled
            ? "border-line/80 bg-[#080d0b]/85 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        )}
      >
        <nav className="wrap flex h-[4.4rem] items-center justify-between gap-4" aria-label="Main">
          <Link href="/" className="shrink-0" aria-label="Renov Reach home">
            <Logo />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {links.map((link) =>
              link.hasMenu ? (
                <div
                  key={link.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={clsx(
                      "flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors",
                      pathname.startsWith("/services")
                        ? "text-mint"
                        : "text-ink/80 hover:text-ink"
                    )}
                    aria-expanded={servicesOpen}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={clsx("transition-transform", servicesOpen && "rotate-180")}
                    />
                  </Link>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full w-[34rem] -translate-x-1/2 pt-3"
                      >
                        <div className="grid grid-cols-2 gap-1 rounded-2xl border border-line bg-[#0d1712] p-2.5 shadow-panel">
                          {services.map((s) => (
                            <Link
                              key={s.slug}
                              href={`/services#${s.slug}`}
                              className="group rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.04]"
                            >
                              <span className="block text-[0.83rem] font-semibold text-ink">
                                {s.navTitle}
                              </span>
                              <span className="mt-0.5 block text-[0.72rem] leading-snug text-muted">
                                {s.benefit}
                              </span>
                            </Link>
                          ))}
                          <Link
                            href="/services"
                            className="col-span-2 mt-1 flex items-center justify-between rounded-xl border border-line/70 bg-white/[0.02] px-3 py-2.5 text-[0.8rem] font-semibold text-mint hover:bg-white/[0.05]"
                          >
                            All eight services
                            <ArrowRight size={14} />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={clsx(
                    "rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors",
                    pathname === link.href ? "text-mint" : "text-ink/80 hover:text-ink"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="hidden sm:block">
              <BookButton size="sm" arrow={false} />
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-ink lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-line bg-[#080d0b] lg:hidden"
            >
              <div className="wrap flex max-h-[calc(100dvh-7rem)] flex-col gap-1 overflow-y-auto py-5">
                {links.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className={clsx(
                      "rounded-xl px-3 py-3 text-[0.95rem] font-medium",
                      pathname === l.href
                        ? "bg-emerald/10 text-mint"
                        : "text-ink/85 hover:bg-white/[0.04]"
                    )}
                  >
                    {l.label}
                  </Link>
                ))}
                <div className="mt-2 rounded-2xl border border-line bg-base2 p-3">
                  <p className="px-1 pb-2 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-sage">
                    Services
                  </p>
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services#${s.slug}`}
                      className="block rounded-lg px-1 py-2 text-[0.85rem] text-muted hover:text-ink"
                    >
                      {s.navTitle}
                    </Link>
                  ))}
                </div>
                <div className="mt-3">
                  <BookButton full />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
