import type { ReactNode } from "react";

interface SectionProps {
  children: ReactNode;
  id?: string;
  className?: string;
  /** Use dark navy background variant */
  dark?: boolean;
}

/**
 * Page section wrapper with consistent padding and max-width container.
 */
export function Section({ children, id, className = "", dark = false }: SectionProps) {
  return (
    <section
      id={id}
      className={[
        "section-padding",
        dark ? "bg-navy-900 text-white" : "bg-white text-navy-900",
        className,
      ].join(" ")}
    >
      <div className="container-narrow">{children}</div>
    </section>
  );
}
