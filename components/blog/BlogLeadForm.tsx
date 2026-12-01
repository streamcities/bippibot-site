"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

const TRACK_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid", "ref"] as const;

function readAttribution(): Record<string, string> {
  const out: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  for (const key of TRACK_KEYS) {
    const value = params.get(key);
    if (value) out[key] = value.slice(0, 200);
  }
  out.landing_page = (window.location.pathname + window.location.search).slice(0, 500);
  if (document.referrer) out.referrer = document.referrer.slice(0, 500);
  return out;
}

type Errors = Partial<Record<"name" | "businessType" | "email" | "phone" | "need", string>>;

const input =
  "mt-1.5 w-full rounded-xl border border-[var(--line-200)] bg-white px-3.5 py-3 text-base text-[var(--navy-900)] outline-none placeholder:text-[var(--slate-500)] focus:border-[var(--blue-500)] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.18)] aria-[invalid=true]:border-red-500";

export default function BlogLeadForm({ articleTitle, articleSlug }: { articleTitle: string; articleSlug: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const attribution = useRef<Record<string, string>>({});
  const formId = `blog-lead-${articleSlug}`;

  useEffect(() => {
    attribution.current = readAttribution();
  }, []);

  function validate(data: FormData): Errors {
    const found: Errors = {};
    const name = String(data.get("name") || "").trim();
    const businessType = String(data.get("businessType") || "").trim();
    const email = String(data.get("email") || "").trim();
    const phone = String(data.get("phone") || "").replace(/[^\d]/g, "");
    const need = String(data.get("need") || "").trim();
    if (name.length < 2) found.name = "Please enter your name.";
    if (businessType.length < 2) found.businessType = "Please tell us what kind of business you run.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) found.email = "Please enter a valid email.";
    if (phone.length < 10 || phone.length > 15) found.phone = "Please enter a phone number with area code.";
    if (need.length < 5) found.need = "Please tell us briefly what you need help with.";
    return found;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("company_website") || "")) {
      setStatus("sent");
      return;
    }
    const found = validate(data);
    setErrors(found);
    if (Object.keys(found).length) {
      form.querySelector<HTMLInputElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    setStatus("sending");
    const fullName = String(data.get("name")).trim().replace(/\s+/g, " ");
    const [first_name, ...rest] = fullName.split(" ");
    const businessType = String(data.get("businessType")).trim();
    const need = String(data.get("need")).trim();
    const attr = attribution.current;
    const tracking = Object.entries(attr)
      .map(([key, value]) => `${key}=${value}`)
      .join("; ");
    try {
      const res = await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name,
          last_name: rest.join(" "),
          email: String(data.get("email")).trim(),
          phone: String(data.get("phone")).trim(),
          source: `Blog: ${articleTitle}`,
          notes: [
            `Discovery request from the blog article “${articleTitle}”.`,
            `Business type: ${businessType}`,
            `What they need: ${need}`,
            tracking ? `Tracking: ${tracking}` : "",
          ]
            .filter(Boolean)
            .join("\n"),
          custom_fields: {
            form: "blog-discovery",
            article_slug: articleSlug,
            article_title: articleTitle,
            business_type: businessType,
            need,
            ...attr,
          },
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="rounded-2xl border border-[var(--line-200)] bg-white p-6 text-center sm:p-8">
        <h2 className="text-2xl font-bold text-[var(--navy-900)]">Thanks, we have your note</h2>
        <p className="mt-2 text-[var(--slate-500)]">Jay will follow up to see whether BippiBot is a fit.</p>
      </div>
    );
  }

  const err = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`${formId}-${key}-error`} className="mt-1 text-sm font-semibold text-red-600">
        {errors[key]}
      </p>
    ) : null;

  const describedBy = (key: keyof Errors) => (errors[key] ? `${formId}-${key}-error` : undefined);

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={`${formId}-title`}
      className="relative rounded-2xl border border-[var(--line-200)] bg-white p-6 text-[var(--navy-900)] shadow-sm sm:p-8"
    >
      <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
        <label>
          Company website
          <input tabIndex={-1} autoComplete="off" name="company_website" defaultValue="" />
        </label>
      </div>
      <h2 id={`${formId}-title`} className="text-2xl font-bold">
        Want help with this in your business?
      </h2>
      <p className="mt-1 text-sm text-[var(--slate-500)]">
        Send a short note and we’ll get back to you. This is a request to talk, not a booking.
      </p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className="block text-sm font-semibold">
            Name
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            required
            maxLength={100}
            autoComplete="name"
            placeholder="Your name"
            className={input}
            aria-invalid={!!errors.name}
            aria-describedby={describedBy("name")}
          />
          {err("name")}
        </div>
        <div>
          <label htmlFor={`${formId}-businessType`} className="block text-sm font-semibold">
            Business type
          </label>
          <input
            id={`${formId}-businessType`}
            name="businessType"
            required
            maxLength={120}
            autoComplete="organization-title"
            placeholder="Med spa, clinic, home services…"
            className={input}
            aria-invalid={!!errors.businessType}
            aria-describedby={describedBy("businessType")}
          />
          {err("businessType")}
        </div>
        <div>
          <label htmlFor={`${formId}-email`} className="block text-sm font-semibold">
            Email
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            inputMode="email"
            required
            maxLength={254}
            autoComplete="email"
            placeholder="you@company.com"
            className={input}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
          />
          {err("email")}
        </div>
        <div>
          <label htmlFor={`${formId}-phone`} className="block text-sm font-semibold">
            Phone
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            required
            maxLength={25}
            autoComplete="tel"
            placeholder="(239) 555-0123"
            className={input}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone")}
          />
          {err("phone")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${formId}-need`} className="block text-sm font-semibold">
            What do you need help with?
          </label>
          <textarea
            id={`${formId}-need`}
            name="need"
            required
            rows={3}
            maxLength={1500}
            placeholder="A sentence or two is enough."
            className={input}
            aria-invalid={!!errors.need}
            aria-describedby={describedBy("need")}
          />
          {err("need")}
        </div>
      </div>

      {status === "error" ? (
        <p role="alert" className="mt-4 text-sm font-semibold text-red-600">
          Sorry, that didn’t go through. Please try again, or email support@bippibot.com.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        aria-busy={status === "sending"}
        className="mt-5 w-full rounded-full bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)] px-6 py-3.5 text-base font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send my note"}
      </button>
      <p className="mt-3 text-xs leading-relaxed text-[var(--slate-500)]">
        We’ll only use this to reply about BippiBot. We don’t sell your information.{" "}
        <a href="/privacy-policy" className="font-semibold underline underline-offset-2">
          Privacy policy
        </a>
        .
      </p>
    </form>
  );
}
