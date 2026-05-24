import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Logo } from "@/components/layout/Logo";

const companyLinks = [
  { href: "/about", labelKey: "about" as const },
  { href: "/services", labelKey: "services" as const },
  { href: "/projects", labelKey: "projects" as const },
  { href: "/contact", labelKey: "contact" as const },
];

/**
 * Site footer with brand, navigation columns, and legal links.
 */
export async function Footer() {
  const t = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  const tContact = await getTranslations("contact");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-900/8 bg-navy-950 text-white">
      <div className="container-narrow mx-auto section-padding !py-12 md:!py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Logo variant="footer" className="mb-1" />
            <p className="mt-3 text-sm text-white/60 max-w-sm leading-relaxed">
              {t("tagline")}
            </p>
          </div>

          {/* Company links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {t("company")}
            </h3>
            <ul className="space-y-3">
              {companyLinks.map(({ href, labelKey }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    {tNav(labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white/40 mb-4">
              {t("legal")}
            </h3>
            <ul className="space-y-3">
              <li>
                <span className="text-sm text-white/70">{t("privacy")}</span>
              </li>
              <li>
                <span className="text-sm text-white/70">{t("terms")}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {year} SciHarbor. {t("rights")}
          </p>
          <a
            href={`mailto:${tContact("email")}`}
            className="text-xs text-white/40 hover:text-white transition-colors"
          >
            {tContact("email")}
          </a>
        </div>
      </div>
    </footer>
  );
}
