import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import type { Locale } from "@/i18n/routing";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`../../../../messages/${locale}.json`)).default;

  return buildPageMetadata({
    locale: locale as Locale,
    title: messages.metadata.about.title,
    description: messages.metadata.about.description,
    path: "/about",
  });
}

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("about");

  const values = [
    { title: t("value1Title"), desc: t("value1Desc") },
    { title: t("value2Title"), desc: t("value2Desc") },
    { title: t("value3Title"), desc: t("value3Desc") },
  ];

  return (
    <Section>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <Card hover={false} className="mb-12 bg-navy-900/3 border-navy-900/10">
        <h2 className="text-xl font-semibold text-navy-900">{t("missionTitle")}</h2>
        <p className="mt-4 text-navy-600 leading-relaxed max-w-3xl">{t("missionDesc")}</p>
      </Card>

      <h2 className="text-2xl font-semibold text-navy-900 mb-8">{t("valuesTitle")}</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {values.map((value) => (
          <Card key={value.title}>
            <h3 className="text-lg font-semibold text-navy-900">{value.title}</h3>
            <p className="mt-2 text-sm text-navy-600 leading-relaxed">{value.desc}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
