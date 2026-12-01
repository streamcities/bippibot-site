"use client";

import { useState, type FormEvent } from "react";

type Variant = "footer" | "page" | "article";

const lightInput =
  "mt-1.5 w-full rounded-xl border border-[var(--line-200)] bg-white px-3.5 py-3 text-base text-[var(--navy-900)] outline-none placeholder:text-[var(--slate-500)] focus:border-[var(--blue-500)] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.18)] aria-[invalid=true]:border-red-500";

const darkInput =
  "mt-1.5 w-full rounded-xl border border-white/20 bg-white/5 px-3.5 py-3 text-base text-white outline-none placeholder:text-[var(--lavender-300)]/70 focus:border-[var(--teal-500)] focus:shadow-[0_0_0_3px_rgba(34,184,207,0.25)] aria-[invalid=true]:border-red-400";

function canspamLine(mailingAddress: string, tone: "light" | "dark") {
  const address = mailingAddress.trim()
    ? mailingAddress.trim()
    : "A street mailing address will appear in every issue once Jay provides it. For now: StreamCities, LLC, Sanibel Island, FL and Las Vegas, NV.";
  return (
    <p className={`mt-3 text-xs leading-relaxed ${tone === "dark" ? "text-[var(--lavender-300)]/70" : "text-[var(--slate-500)]"}`}>
      The Bippi Brief is a free email from BippiBot, planned for every other Tuesday. You can unsubscribe in any issue. We do
      not sell your email. {address}{" "}
      <a href="/privacy-policy" className="font-semibold underline underline-offset-2">
        Privacy policy
      </a>
      .
    </p>
  );
}

export default function BippiBriefSignupClient({
  variant,
  formUrl,
  mailingAddress,
}: {
  variant: Variant;
  formUrl: string;
  mailingAddress: string;
}) {
  const dark = variant === "footer";
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "saved" | "error">("idle");
  const id = `brief-signup-${variant}`;

  async function onWaitlistSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const data = new FormData(event.currentTarget);
    if (String(data.get("company_website") || "")) {
      setStatus("saved");
      return;
    }
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
      setError("Please enter a valid email.");
      return;
    }
    if (!consent) {
      setError("Please check the box if you want us to save your email for when signup opens.");
      return;
    }
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/brief-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          consent: true,
          source: `The Bippi Brief signup (${variant})`,
          page: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  }

  const heading =
    variant === "page" ? "Get The Bippi Brief" : variant === "article" ? "Get The Bippi Brief" : "The Bippi Brief";
  const intro =
    "A short email every other Tuesday for local business owners. We cover front desk and follow-up work, AI content and TikTok Shop videos, and other useful AI for small businesses.";

  if (formUrl) {
    return (
      <div className={variant === "footer" ? "" : "rounded-2xl border border-[var(--line-200)] bg-white p-6 sm:p-8"}>
        <h2 className={`text-xl font-bold sm:text-2xl ${dark ? "text-white" : "text-[var(--navy-900)]"}`}>{heading}</h2>
        <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-[var(--lavender-300)]/80" : "text-[var(--slate-500)]"}`}>
          {intro}
        </p>
        <iframe
          src={formUrl}
          title="Subscribe to The Bippi Brief"
          className="mt-4 h-[320px] w-full rounded-xl border-0 bg-transparent"
        />
        {canspamLine(mailingAddress, dark ? "dark" : "light")}
      </div>
    );
  }

  if (status === "saved") {
    return (
      <div
        role="status"
        className={variant === "footer" ? "" : "rounded-2xl border border-[var(--line-200)] bg-white p-6 sm:p-8"}
      >
        <h2 className={`text-xl font-bold sm:text-2xl ${dark ? "text-white" : "text-[var(--navy-900)]"}`}>
          Signup opens soon
        </h2>
        <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-[var(--lavender-300)]/80" : "text-[var(--slate-500)]"}`}>
          We saved your email and will add you when the list is ready. This is not a subscription yet.
        </p>
      </div>
    );
  }

  return (
    <div className={variant === "footer" ? "" : "rounded-2xl border border-[var(--line-200)] bg-white p-6 sm:p-8"}>
      <h2 className={`text-xl font-bold sm:text-2xl ${dark ? "text-white" : "text-[var(--navy-900)]"}`}>{heading}</h2>
      <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-[var(--lavender-300)]/80" : "text-[var(--slate-500)]"}`}>
        <span className="font-semibold">Signup opens soon.</span> {intro} Leave your email if you want us to add you when
        the newsletter is set up. We will not treat this as a subscription until then.
      </p>
      <form noValidate onSubmit={onWaitlistSubmit} className="relative mt-4" aria-describedby={`${id}-status`}>
        <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
          <label>
            Company website
            <input tabIndex={-1} autoComplete="off" name="company_website" defaultValue="" />
          </label>
        </div>
        <label htmlFor={`${id}-email`} className={`block text-sm font-semibold ${dark ? "text-white" : "text-[var(--navy-900)]"}`}>
          Email
        </label>
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          required
          maxLength={254}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          className={dark ? darkInput : lightInput}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <label htmlFor={`${id}-consent`} className={`mt-3 flex items-start gap-3 text-sm leading-snug ${dark ? "text-[var(--lavender-300)]" : "text-[var(--navy-900)]"}`}>
          <input
            id={`${id}-consent`}
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(event) => setConsent(event.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--teal-500)]"
          />
          <span>
            Save my email so you can add me to The Bippi Brief when signup opens. I understand this is not a subscription
            yet.
          </span>
        </label>
        {error ? (
          <p id={`${id}-error`} role="alert" className="mt-2 text-sm font-semibold text-red-500">
            {error}
          </p>
        ) : null}
        {status === "error" ? (
          <p role="alert" className="mt-2 text-sm font-semibold text-red-500">
            Sorry, that didn’t go through. Please try again, or email support@bippibot.com.
          </p>
        ) : null}
        <button
          type="submit"
          disabled={status === "sending"}
          aria-busy={status === "sending"}
          className={`mt-4 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60 ${
            dark
              ? "bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)]"
              : "w-full bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)] py-3.5 text-base"
          }`}
        >
          {status === "sending" ? "Saving…" : "Save my email for later"}
        </button>
      </form>
      {canspamLine(mailingAddress, dark ? "dark" : "light")}
    </div>
  );
}
