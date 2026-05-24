"use client";

import { motion } from "framer-motion";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

/**
 * Consistent page title block with entrance animation.
 */
export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mb-12 md:mb-16 max-w-3xl"
    >
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-navy-900">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 text-lg text-navy-600 leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}
