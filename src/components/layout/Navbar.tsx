"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "./Logo";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { href: "/", key: "home" as const },
  { href: "/services", key: "services" as const },
  { href: "/about", key: "about" as const },
  { href: "/projects", key: "projects" as const },
  { href: "/contact", key: "contact" as const },
];

/**
 * Responsive top navigation with mobile drawer, active link states,
 * language switcher, and primary CTA.
 */
export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-navy-900/8 bg-white/90 backdrop-blur-md">
      <nav className="container-narrow mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo variant="navbar" />

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map(({ href, key }) => (
            <li key={key}>
              <Link
                href={href}
                className={[
                  "px-3 py-2 text-sm font-medium rounded-[var(--radius-button)] transition-colors",
                  isActive(href)
                    ? "text-accent bg-accent-muted/50"
                    : "text-navy-700 hover:text-navy-900 hover:bg-navy-900/5",
                ].join(" ")}
              >
                {t(key)}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href="/contact"
            className="inline-flex items-center rounded-[var(--radius-button)] bg-navy-900 px-4 py-2 text-sm font-medium text-white hover:bg-navy-800 transition-colors"
          >
            {t("cta")}
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          className="lg:hidden p-2 rounded-lg text-navy-800 hover:bg-navy-900/5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-navy-900/8 bg-white overflow-hidden"
          >
            <ul className="flex flex-col px-4 py-4 gap-1">
              {navItems.map(({ href, key }) => (
                <li key={key}>
                  <Link
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className={[
                      "block px-3 py-3 text-sm font-medium rounded-lg",
                      isActive(href) ? "text-accent bg-accent-muted/50" : "text-navy-700",
                    ].join(" ")}
                  >
                    {t(key)}
                  </Link>
                </li>
              ))}
              <li className="pt-3 flex flex-col gap-3 border-t border-navy-900/8 mt-2">
                <LanguageSwitcher />
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="text-center rounded-[var(--radius-button)] bg-navy-900 px-4 py-3 text-sm font-medium text-white"
                >
                  {t("cta")}
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
