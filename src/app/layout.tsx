import type { ReactNode } from "react";

/**
 * Root layout — required by Next.js App Router.
 * Locale-specific UI lives under app/[locale]/layout.tsx.
 */
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
