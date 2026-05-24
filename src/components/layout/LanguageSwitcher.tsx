"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/routing";
import type { Locale } from "@/i18n/routing";

const locales: Locale[] = ["en", "zh", "fr", "es"];

/**
 * Language switcher with persistent locale via next-intl cookie (NEXT_LOCALE).
 * Replaces the current path under the selected locale without a full reload.
 */
export function LanguageSwitcher() {
  const t = useTranslations("language");
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();

  const handleChange = (newLocale: Locale) => {
    if (newLocale === locale) return;

    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  return (
    <div className="relative">
      <label htmlFor="language-select" className="sr-only">
        {t("label")}
      </label>
      <select
        id="language-select"
        value={locale}
        onChange={(e) => handleChange(e.target.value as Locale)}
        disabled={isPending}
        className={[
          "appearance-none rounded-[var(--radius-button)] border border-navy-900/12",
          "bg-white px-3 py-2 pr-8 text-sm font-medium text-navy-800",
          "cursor-pointer transition-colors hover:border-navy-700/30",
          "focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent",
          isPending ? "opacity-60" : "",
        ].join(" ")}
        aria-label={t("label")}
      >
        {locales.map((loc) => (
          <option key={loc} value={loc}>
            {t(loc)}
          </option>
        ))}
      </select>
      {/* Custom chevron */}
      <span
        className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-navy-600"
        aria-hidden
      >
        ▾
      </span>
    </div>
  );
}
