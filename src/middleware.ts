import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * Edge middleware: locale detection, cookie persistence, and redirects.
 * Unprefixed paths (e.g. /) redirect to the user's preferred locale.
 */
export default createMiddleware(routing);

export const config = {
  // Match all pathnames except API routes, static files, and Next internals
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
