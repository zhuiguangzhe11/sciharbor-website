import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

/**
 * next-intl plugin wires locale-aware request config into the Next.js build.
 * The path points to our getRequestConfig export in src/i18n/request.ts.
 */
const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Enable React strict mode for safer development
  reactStrictMode: true,
};

export default withNextIntl(nextConfig);
