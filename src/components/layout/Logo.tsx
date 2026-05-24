"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

/** Trimmed logo aspect ratio (591 × 531, transparent PNG) */
const LOGO_ASPECT = 591 / 531;

type LogoVariant = "navbar" | "footer";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
}

const variantConfig: Record<
  LogoVariant,
  { height: number; priority: boolean; className: string }
> = {
  navbar: {
    height: 42,
    priority: true,
    className: "",
  },
  footer: {
    height: 50,
    priority: false,
    // Subtle glow so the logo reads clearly on the dark footer
    className: "drop-shadow-[0_2px_12px_rgba(255,255,255,0.12)]",
  },
};

/**
 * SciHarbor brand logo — trimmed transparent PNG, links to home.
 */
export function Logo({ variant = "navbar", className = "" }: LogoProps) {
  const t = useTranslations("brand");
  const { height, priority, className: variantClass } = variantConfig[variant];
  const width = Math.round(height * LOGO_ASPECT);

  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center transition-opacity hover:opacity-90 ${className}`}
      aria-label="SciHarbor home"
    >
      <Image
        src="/logo.png"
        alt={`${t("name")} — ${t("slogan")}`}
        width={width}
        height={height}
        className={`block h-auto w-auto object-contain ${variantClass}`}
        style={{ height, maxHeight: height, width: "auto" }}
        priority={priority}
      />
    </Link>
  );
}
