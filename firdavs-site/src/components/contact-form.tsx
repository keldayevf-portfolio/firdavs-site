"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

type Status = "idle" | "sending" | "success" | "error";

export function ContactForm({ t }: { t: Dictionary }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({ name: "", email: "", message: "" });

  const update = (key: keyof typeof values, value: string) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = t.contact.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) next.email = t.contact.email;
    if (values.message.trim().length < 10) next.message = t.contact.message;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    if (!validate()) {
      setStatus("idle");
      return;
    }
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error("request failed");
      setStatus("success");
      setValues({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="surface flex flex-col items-start gap-3 p-8" role="status">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
          ✓
        </span>
        <p className="text-[15px] font-medium text-white">{t.contact.success}</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn h-9 px-4 text-[13px]">
          {t.contact.send}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mono-label mb-2 block">
            {t.contact.name}
          </label>
          <input
            id="name"
            name="name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            placeholder={t.contact.namePlaceholder}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className={`input ${errors.name ? "border-red-400/60" : ""}`}
            required
          />
        </div>
        <div>
          <label htmlFor="email" className="mono-label mb-2 block">
            {t.contact.email}
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            placeholder={t.contact.emailPlaceholder}
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className={`input ${errors.email ? "border-red-400/60" : ""}`}
            required
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mono-label mb-2 block">
          {t.contact.message}
        </label>
        <textarea
          id="message"
          name="message"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
          placeholder={t.contact.messagePlaceholder}
          rows={6}
          maxLength={5000}
          aria-invalid={Boolean(errors.message)}
          className={`input resize-y ${errors.message ? "border-red-400/60" : ""}`}
          required
        />
      </div>

      {Object.keys(errors).length > 0 && (
        <p className="text-[12.5px] text-red-300">{t.contact.invalid}</p>
      )}
      {status === "error" && <p className="text-[12.5px] text-red-300">{t.contact.error}</p>}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <p className="text-[11.5px] text-muted-2">{t.contact.responseNote}</p>
        <button type="submit" disabled={status === "sending"} className="btn btn-primary h-11 px-6">
          {status === "sending" ? t.contact.sending : t.contact.send}
        </button>
      </div>
    </form>
  );
}
