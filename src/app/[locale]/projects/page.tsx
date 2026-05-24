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
    title: messages.metadata.projects.title,
    description: messages.metadata.projects.description,
    path: "/projects",
  });
}

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("projects");

  const projects = [
    { title: t("project1Title"), desc: t("project1Desc") },
    { title: t("project2Title"), desc: t("project2Desc") },
    { title: t("project3Title"), desc: t("project3Desc") },
  ];

  return (
    <Section>
      <PageHeader title={t("title")} subtitle={t("subtitle")} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
        {projects.map((project) => (
          <Card key={project.title}>
            <span className="inline-block rounded-full bg-accent-muted px-3 py-1 text-xs font-medium text-accent">
              {t("status")}
            </span>
            <h2 className="mt-4 text-lg font-semibold text-navy-900">{project.title}</h2>
            <p className="mt-2 text-sm text-navy-600 leading-relaxed">{project.desc}</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
