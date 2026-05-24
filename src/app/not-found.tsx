import Link from "next/link";

/**
 * Global 404 page — shown when a route does not exist.
 */
export default function NotFound() {
  return (
    <html lang="en">
      <body className="min-h-screen flex items-center justify-center bg-white text-navy-900 font-sans">
        <div className="text-center px-4">
          <h1 className="text-6xl font-semibold text-navy-900">404</h1>
          <p className="mt-4 text-navy-600">Page not found.</p>
          <Link
            href="/en"
            className="mt-8 inline-block rounded-lg bg-navy-900 px-6 py-3 text-sm font-medium text-white hover:bg-navy-800 transition-colors"
          >
            Go to Home
          </Link>
        </div>
      </body>
    </html>
  );
}
