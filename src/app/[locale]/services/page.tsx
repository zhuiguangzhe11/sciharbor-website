import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import type { Locale } from "@/i18n/routing";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

/** Number of service offerings — keep in sync with messages/{locale}.json */
const SERVICE_COUNT = 6;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`../../../../messages/${locale}.json`)).default;

  return buildPageMetadata({
    locale: locale as Locale,
    title: messages.metadata.services.title,
    description: messages.metadata.services.description,
    path: "/services",
  });
}

interface ServicesPageProps {
  params: Promise<{ locale: string }>;
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("services");

  const services = Array.from({ length: SERVICE_COUNT }, (_, i) => {
    const n = i + 1;
    return {
      title: t(`service${n}Title` as "service1Title"),
      desc: t(`service${n}Desc` as "service1Desc"),
    };
  });

  return (
    <Section>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {services.map((service, index) => (
          <Card key={service.title}>
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2 className="mt-3 text-xl font-semibold text-navy-900 leading-snug">
              {service.title}
            </h2>
            <p className="mt-3 text-sm text-navy-600 leading-relaxed">{service.desc}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
