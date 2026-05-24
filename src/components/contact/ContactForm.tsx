"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

/**
 * Contact form placeholder — wire to your API route or email service in production.
 */
export function ContactForm() {
  const t = useTranslations("contact");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Connect to /api/contact or external service (Resend, SendGrid, etc.)
  };

  const inputClass = [
    "w-full rounded-[var(--radius-button)] border border-navy-900/12 bg-white",
    "px-4 py-3 text-sm text-navy-900 placeholder:text-navy-600/50",
    "focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent",
    "transition-colors",
  ].join(" ");

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-navy-800 mb-1.5">
            {t("nameLabel")}
          </label>
          <input id="name" name="name" type="text" required className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy-800 mb-1.5">
            {t("emailLabel")}
          </label>
          <input id="email" name="email" type="email" required className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="organization" className="block text-sm font-medium text-navy-800 mb-1.5">
          {t("orgLabel")}
        </label>
        <input id="organization" name="organization" type="text" className={inputClass} />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-navy-800 mb-1.5">
          {t("messageLabel")}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className={inputClass}
        />
      </div>

      <Button type="submit" size="lg">
        {t("submit")}
      </Button>
    </form>
  );
}
