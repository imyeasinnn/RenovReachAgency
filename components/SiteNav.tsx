"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/ui/Icon";
import { BookButton } from "@/components/booking/Booking";
import { services } from "@/lib/content";
import { scrollToTop } from "@/lib/scroll";
import clsx from "clsx";

const links = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasMenu: true },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Articles", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [menuTop, setMenuTop] = useState(0);
  const headerRef = useRef<HTMLElement | null>(null);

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

  // Lock the page on the root element: the body lock broke the sticky header
  // and moved the scroll position. This keeps both, so the menu opens in view.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  // The panel is fixed to the viewport, directly under the sticky header.
  useEffect(() => {
    if (!open) return;
    const measure = () => {
      const el = headerRef.current;
      if (el) setMenuTop(Math.round(el.getBoundingClientRect().bottom));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [open]);

  // A closed menu never keeps its Services list open.
  useEffect(() => {
    if (!open) setServicesOpen(false);
  }, [open]);

  // The booking popup must never open on top of a locked page.
  useEffect(() => {
    const onBook = () => {
      setOpen(false);
      setServicesOpen(false);
    };
    window.addEventListener("renov:book", onBook);
    return () => window.removeEventListener("renov:book", onBook);
  }, []);

  // Escape closes the menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const closeMenu = () => {
    setOpen(false);
    setServicesOpen(false);
  };

  /**
   * A link to the page you are already on does not navigate, so make it go to
   * the top instead. Other links navigate, and ScrollManager puts the new page
   * at the top.
   */
  const onNavClick = (href: string, event: React.MouseEvent<HTMLAnchorElement>) => {
    const menuWasOpen = open;
    closeMenu();
    if (pathname !== href) return;
    event.preventDefault();
    // The mobile menu locks the page, so jump instantly instead of animating.
    scrollToTop(!menuWasOpen);
  };

  return (
    <div className="sticky top-0 z-50">
      {open ? (
        <div
          aria-hidden
          onClick={closeMenu}
          className="fixed inset-0 z-0 bg-black/50 lg:hidden"
        />
      ) : null}

      <div className="relative z-10 border-b border-line/60 bg-[#060b09]">
        <div className="wrap flex items-center justify-center gap-2 py-2 text-center">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
          <p className="text-[0.74rem] font-medium tracking-[0.02em] text-muted">
            $297/m | No contract | Cancel any time
          </p>
        </div>
      </div>

      <header
        ref={headerRef}
        className={clsx(
          "relative z-10 border-b border-line/80 bg-[#080d0b]/95 backdrop-blur-xl transition-colors duration-300",
          scrolled && "bg-[#080d0b]"
        )}
      >
        <nav className="wrap flex h-[4.4rem] items-center justify-between gap-4" aria-label="Main">
          <Link
            href="/"
            className="shrink-0"
            aria-label="Renov Reach home"
            onClick={(event) => onNavClick("/", event)}
          >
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
                    onClick={(event) => onNavClick(link.href, event)}
                    className={clsx(
                      "flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors",
                      pathname.startsWith("/services")
                        ? "text-mint"
                        : "text-ink hover:text-ink"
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
                  onClick={(event) => onNavClick(link.href, event)}
                  className={clsx(
                    "rounded-full px-3.5 py-2 text-[0.86rem] font-medium transition-colors",
                    pathname === link.href ? "text-mint" : "text-ink hover:text-ink"
                  )}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <BookButton size="sm" arrow={false} />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-line bg-white/[0.03] text-ink lg:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Fixed to the viewport, outside the blurred header, so it always opens in view. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            style={{ top: menuTop }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 z-20 border-t border-line bg-[#080d0b] lg:hidden"
          >
            <div
              style={{ maxHeight: `calc(100dvh - ${menuTop}px)` }}
              className="wrap flex flex-col gap-0.5 overflow-y-auto overscroll-contain py-4"
            >
                {links.map((l) =>
                  l.hasMenu ? (
                    <div key={l.href}>
                      <div className="flex items-center gap-1">
                        <Link
                          href={l.href}
                          onClick={(event) => onNavClick(l.href, event)}
                          className={clsx(
                            "flex min-h-[2.75rem] flex-1 items-center rounded-xl px-3 text-[0.95rem] font-medium",
                            pathname.startsWith("/services")
                              ? "bg-emerald/10 text-mint"
                              : "text-ink hover:bg-white/[0.04]"
                          )}
                        >
                          {l.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setServicesOpen((v) => !v)}
                          aria-expanded={servicesOpen}
                          aria-controls="mobile-menu-services"
                          aria-label={servicesOpen ? "Hide services" : "Show services"}
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-ink transition-colors hover:bg-white/[0.04] hover:text-ink"
                        >
                          <ChevronDown
                            size={16}
                            className={clsx(
                              "transition-transform duration-200",
                              servicesOpen && "rotate-180"
                            )}
                          />
                        </button>
                      </div>

                      <AnimatePresence initial={false}>
                        {servicesOpen && (
                          <motion.div
                            id="mobile-menu-services"
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="mb-1 ml-3 mt-1 border-l border-line/70 pl-2"
                          >
                            {services.map((s) => (
                              <Link
                                key={s.slug}
                                href={`/services#${s.slug}`}
                                onClick={closeMenu}
                                className="flex min-h-[2.75rem] items-center rounded-lg px-3 text-[0.88rem] text-muted transition-colors hover:bg-white/[0.04] hover:text-ink"
                              >
                                {s.navTitle}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={(event) => onNavClick(l.href, event)}
                      className={clsx(
                        "flex min-h-[2.75rem] items-center rounded-xl px-3 text-[0.95rem] font-medium",
                        pathname === l.href
                          ? "bg-emerald/10 text-mint"
                          : "text-ink hover:bg-white/[0.04]"
                      )}
                    >
                      {l.label}
                    </Link>
                  )
                )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
