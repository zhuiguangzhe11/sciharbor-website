"use client";

import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

const stats = [
  { value: "120+", key: "institutions" as const },
  { value: "500+", key: "projects" as const },
  { value: "99.9%", key: "quality" as const },
];

/**
 * Animated hero section with gradient background and key metrics.
 */
export function HomeHero() {
  const t = useTranslations("home");

  return (
    <section className="gradient-hero text-white overflow-hidden">
      <div className="container-narrow mx-auto section-padding">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide uppercase"
          >
            {t("badge")}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15] text-gradient"
          >
            {t("heroTitle")}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-base md:text-lg text-white/70 leading-relaxed max-w-2xl"
          >
            {t("heroSubtitle")}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-wrap gap-4"
          >
            <Link
              href="/services"
              className="inline-flex items-center rounded-[var(--radius-button)] bg-white px-6 py-3 text-sm font-medium text-navy-900 hover:bg-white/90 transition-colors"
            >
              {t("heroCta")}
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center rounded-[var(--radius-button)] border border-white/30 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              {t("heroSecondary")}
            </Link>
          </motion.div>
        </div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-lg"
        >
          {stats.map(({ value, key }) => (
            <div key={key} className="border-l border-white/20 pl-4">
              <p className="text-2xl md:text-3xl font-semibold">{value}</p>
              <p className="mt-1 text-xs text-white/50 uppercase tracking-wider">
                {t(`stats.${key}`)}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
