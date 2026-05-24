import { getTranslations } from "next-intl/server";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/metadata";
import type { Locale } from "@/i18n/routing";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { HomeHero } from "@/components/home/HomeHero";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`../../../messages/${locale}.json`)).default;

  return buildPageMetadata({
    locale: locale as Locale,
    title: messages.metadata.home.title,
    description: messages.metadata.home.description,
    path: "",
  });
}

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");

  const features = [
    { title: t("feature1Title"), desc: t("feature1Desc"), icon: "⬡" },
    { title: t("feature2Title"), desc: t("feature2Desc"), icon: "◈" },
    { title: t("feature3Title"), desc: t("feature3Desc"), icon: "◎" },
  ];

  return (
    <>
      <HomeHero />
      <Section>
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight text-navy-900">
            {t("featuresTitle")}
          </h2>
          <p className="mt-3 text-navy-600">{t("featuresSubtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature) => (
            <Card key={feature.title}>
              <span className="text-2xl text-accent mb-4 block" aria-hidden>
                {feature.icon}
              </span>
              <h3 className="text-lg font-semibold text-navy-900">{feature.title}</h3>
              <p className="mt-2 text-sm text-navy-600 leading-relaxed">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section dark>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <h2 className="text-2xl md:text-3xl font-semibold max-w-xl">{t("ctaTitle")}</h2>
          <Link
            href="/contact"
            className="shrink-0 inline-flex items-center rounded-[var(--radius-button)] bg-white px-6 py-3 text-sm font-medium text-navy-900 hover:bg-white/90 transition-colors"
          >
            {t("ctaButton")}
          </Link>
        </div>
      </Section>
    </>
  );
}
