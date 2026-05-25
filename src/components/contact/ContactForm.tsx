"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

type FormStatus = "idle" | "submitting" | "success" | "error";

/**
 * Contact form powered by Formspree.
 * Notifications → info@sciharbor.tech (set in Formspree dashboard)
 */
export function ContactForm() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<FormStatus>("idle");
  const successTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const formspreeEndpoint =
    process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID
      ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_FORM_ID}`
      : "https://formspree.io/f/mvzybwny";

  useEffect(() => {
    return () => {
      if (successTimerRef.current) {
        clearTimeout(successTimerRef.current);
      }
    };
  }, []);

  const inputClass = [
    "w-full rounded-[var(--radius-button)] border border-navy-900/12 bg-white",
    "px-4 py-3 text-sm text-navy-900 placeholder:text-navy-600/50",
    "focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent",
    "transition-colors disabled:opacity-60 disabled:cursor-not-allowed",
  ].join(" ");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setStatus("submitting");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset();
        setStatus("success");
        if (successTimerRef.current) clearTimeout(successTimerRef.current);
        successTimerRef.current = setTimeout(() => setStatus("idle"), 1600);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {status === "error" && (
        <div
          role="alert"
          className="rounded-[var(--radius-card)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {t("errorMessage")}
        </div>
      )}

      {status === "success" && (
        <div
          role="status"
          aria-live="polite"
          className="rounded-[var(--radius-card)] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
        >
          {t("successMessage")}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-navy-800 mb-1.5">
            {t("nameLabel")}
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            disabled={status === "submitting"}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy-800 mb-1.5">
            {t("workEmailLabel")}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            disabled={status === "submitting"}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="organization" className="block text-sm font-medium text-navy-800 mb-1.5">
          {t("orgLabel")}
        </label>
        <input
          id="organization"
          name="organization"
          type="text"
          disabled={status === "submitting"}
          className={inputClass}
        />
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
          disabled={status === "submitting"}
          className={inputClass}
        />
      </div>

      <input type="hidden" name="_subject" value="New inquiry — SciHarbor website" />
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <Button type="submit" size="lg" disabled={status === "submitting"}>
        {status === "success" ? "✓" : status === "submitting" ? t("submitting") : t("submit")}
      </Button>
    </form>
  );
}
