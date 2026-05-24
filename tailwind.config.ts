import type { Config } from "tailwindcss";

/**
 * Tailwind CSS v4 uses @theme in globals.css for design tokens.
 * This file documents the content paths and can host plugins if needed.
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
};

export default config;
