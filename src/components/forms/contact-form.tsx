"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Lock, Send } from "lucide-react";

import { Icon } from "@/components/ui/icon";
import { budgetOptions, serviceOptions } from "@/content/contact";
import { cn } from "@/lib/cn";

interface ContactFormState {
  name: string;
  email: string;
  service: string;
  budget: string;
  details: string;
}

const initialForm: ContactFormState = {
  name: "",
  email: "",
  service: "",
  budget: "",
  details: "",
};

type DeliveryStatus = "complete" | "sheet_only" | "email_fallback";

const fieldClasses =
  "w-full rounded-[0.5rem] border border-input bg-[rgba(19,19,22,0.6)] px-4 py-3 text-base font-medium text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none";

const labelClasses = "type-label mb-2 block text-muted-foreground";

export function ContactForm() {
  const [form, setForm] = useState<ContactFormState>(initialForm);
  const [deliveryStatus, setDeliveryStatus] = useState<DeliveryStatus | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          fax_number: new FormData(e.currentTarget).get("fax_number"),
        }),
      });
      const result = (await response.json()) as {
        delivery?: DeliveryStatus;
        error?: string;
      };

      if (!response.ok || !result.delivery) {
        setErrorMessage(
          result.error ?? "We could not send your inquiry. Please try again.",
        );
        return;
      }

      setDeliveryStatus(result.delivery);
    } catch {
      setErrorMessage(
        "We could not send your inquiry. Your entries are still here; please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  const handleReset = () => {
    setForm(initialForm);
    setDeliveryStatus(null);
    setErrorMessage("");
  };

  if (deliveryStatus) {
    return (
      <div role="status" className="flex h-full flex-col items-center justify-center gap-4 p-10 text-center">
        <div className="glass-strong glow-primary flex size-16 items-center justify-center rounded-2xl text-primary">
          <Icon icon={Send} size="lg" />
        </div>
        <h2 className="type-h2">Inquiry Received.</h2>
        <p className="max-w-md text-base leading-6 text-muted-foreground">
          {deliveryStatus === "complete"
            ? "Thanks for reaching out. Your inquiry has been recorded and our team has been notified. We will get back to you within 24 hours."
            : deliveryStatus === "sheet_only"
              ? "Thanks for reaching out. Your inquiry is safely recorded. Our team notification is delayed, but we will get back to you within 24 hours."
              : "Thanks for reaching out. Our team has received your inquiry by email. Spreadsheet archiving is temporarily unavailable; we will get back to you within 24 hours."}
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="motion-button type-button mt-2 rounded-[0.5rem] border border-[#494454] bg-[rgba(19,19,22,0.6)] px-6 py-3 text-foreground hover:bg-white/5"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div
        aria-hidden="true"
        className="absolute -left-[10000px] h-px w-px overflow-hidden"
      >
        <label htmlFor="fax_number">Leave this field empty</label>
        <input
          id="fax_number"
          name="fax_number"
          type="text"
          tabIndex={-1}
          autoComplete="new-password"
        />
      </div>
      <div className="grid grid-cols-1 gap-6 xs:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Jane Doe"
            value={form.name}
            onChange={handleChange}
            className={fieldClasses}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="jane@company.com"
            value={form.email}
            onChange={handleChange}
            className={fieldClasses}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xs:grid-cols-2">
        <div>
          <label htmlFor="service" className={labelClasses}>
            Primary Service
          </label>
          <select
            id="service"
            name="service"
            required
            value={form.service}
            onChange={handleChange}
            className={cn(fieldClasses, "appearance-none")}
          >
            <option value="" disabled>
              Select an option
            </option>
            {serviceOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="budget" className={labelClasses}>
            Estimated Budget
          </label>
          <select
            id="budget"
            name="budget"
            required
            value={form.budget}
            onChange={handleChange}
            className={cn(fieldClasses, "appearance-none")}
          >
            <option value="" disabled>
              Select range
            </option>
            {budgetOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="details" className={labelClasses}>
          Project Details
        </label>
        <textarea
          id="details"
          name="details"
          required
          minLength={10}
          maxLength={5_000}
          rows={5}
          placeholder="Tell us about your objectives, timeline, and any specific requirements..."
          value={form.details}
          onChange={handleChange}
          className={fieldClasses}
        />
      </div>

      <div className="flex flex-col items-center justify-between gap-4 xs:flex-row">
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <Icon icon={Lock} size="sm" />
          <span>Your information is secure and confidential.</span>
        </p>
        {errorMessage && (
          <p role="alert" className="text-sm text-red-300">
            {errorMessage}
          </p>
        )}
        <button
          type="submit"
          disabled={sending}
          className="motion-button type-button inline-flex items-center gap-2 rounded-[0.5rem] bg-gradient-to-br from-[#d0bcff] to-[#6d3bd7] px-8 py-3.5 text-white hover:shadow-[0_0_20px_rgba(109,59,215,0.5)] disabled:pointer-events-none disabled:opacity-60"
        >
          <span>{sending ? "Sending…" : "Submit Inquiry"}</span>
          <Icon icon={Send} size="sm" />
        </button>
      </div>
    </form>
  );
}
