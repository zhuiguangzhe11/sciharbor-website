import type { Metadata } from "next";
import type { Locale } from "@/i18n/routing";

/** Base URL for canonical links — update for production deployment */
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sciharbor.tech";

const localeToOg: Record<Locale, string> = {
  en: "en_US",
  zh: "zh_CN",
  fr: "fr_FR",
  es: "es_ES",
};

interface PageMetadataOptions {
  locale: Locale;
  title: string;
  description: string;
  path?: string;
}

/**
 * Builds consistent, SEO-ready metadata for any page.
 * Supports Open Graph, Twitter cards, and hreflang alternates.
 */
export function buildPageMetadata({
  locale,
  title,
  description,
  path = "",
}: PageMetadataOptions): Metadata {
  const fullTitle = `${title} | SciHarbor`;
  const url = `${SITE_URL}/${locale}${path}`;

  const languages: Record<string, string> = {
    en: `${SITE_URL}/en${path}`,
    zh: `${SITE_URL}/zh${path}`,
    fr: `${SITE_URL}/fr${path}`,
    es: `${SITE_URL}/es${path}`,
    "x-default": `${SITE_URL}/en${path}`,
  };

  return {
    title: fullTitle,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: url,
      languages,
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: "SciHarbor",
      locale: localeToOg[locale],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
    icons: {
      icon: "/logo.png",
      apple: "/logo.png",
    },
  };
}
