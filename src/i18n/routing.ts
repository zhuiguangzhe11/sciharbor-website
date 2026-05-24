import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

/**
 * Supported locales and URL prefix strategy.
 * localePrefix: "always" enforces /en, /zh, /fr, /es on every route.
 */
export const routing = defineRouting({
  locales: ["en", "zh", "fr", "es"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: {
    // Persist language choice across sessions (1 year)
    maxAge: 60 * 60 * 24 * 365,
    name: "NEXT_LOCALE",
  },
});

/** Type-safe navigation helpers bound to our routing config */
export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);

export type Locale = (typeof routing.locales)[number];
