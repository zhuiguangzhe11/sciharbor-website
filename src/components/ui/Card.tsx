"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  /** Enable subtle hover lift animation */
  hover?: boolean;
}

/**
 * Rounded card container with optional Framer Motion hover effect.
 * Used across feature grids, services, and project listings.
 */
export function Card({ children, className = "", hover = true }: CardProps) {
  const baseClass = [
    "rounded-[var(--radius-card)] border border-navy-900/8 bg-white p-6 md:p-8",
    "shadow-[var(--shadow-card)]",
    className,
  ].join(" ");

  if (!hover) {
    return <div className={baseClass}>{children}</div>;
  }

  return (
    <motion.div
      className={baseClass}
      whileHover={{ y: -4, boxShadow: "var(--shadow-card-hover)" }}
      transition={{ duration: 0.2, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
