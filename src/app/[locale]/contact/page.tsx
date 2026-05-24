import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import type { Locale } from "@/i18n/routing";
import { Section } from "@/components/ui/Section";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`../../../../messages/${locale}.json`)).default;

  return buildPageMetadata({
    locale: locale as Locale,
    title: messages.metadata.contact.title,
    description: messages.metadata.contact.description,
    path: "/contact",
  });
}

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contact");

  const hubs = [t("cityBerlin"), t("cityNewYork"), t("cityShanghai")] as const;

  return (
    <Section>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16">
        <div className="lg:col-span-3">
          <ContactForm />
        </div>

        <aside className="lg:col-span-2">
          <div className="rounded-[var(--radius-card)] border border-navy-900/8 bg-navy-900/3 p-6 md:p-8">
            <h2 className="text-lg font-semibold text-navy-900">{t("infoTitle")}</h2>
            <ul className="mt-6 space-y-4 text-sm text-navy-600">
              <li>
                <span className="block text-xs uppercase tracking-wider text-navy-600/60 mb-1">
                  {t("emailLabel")}
                </span>
                <a href={`mailto:${t("email")}`} className="text-accent hover:underline">
                  {t("email")}
                </a>
              </li>
              <li>
                <span className="block text-xs uppercase tracking-wider text-navy-600/60 mb-1">
                  {t("locationLabel")}
                </span>
                <p className="font-medium text-navy-900 leading-snug">
                  {t("locationNetwork")}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {hubs.map((city) => (
                    <li
                      key={city}
                      className="rounded-full border border-navy-900/10 bg-white px-3 py-1 text-xs font-medium tracking-wide text-navy-700"
                    >
                      {city}
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </Section>
  );
}
