import Link from "next/link";
import type { Metadata } from "next";
import { ctaHref, ctaTarget } from "@/lib/booking";

/** BOOKING_URL is unset, so every booking button goes to the contact form. */
export const BOOK_HREF = ctaHref("/contact-us#contact-form", "ai-agency", "cta");
export const BRIEF_URL = "https://the-bippi-brief.beehiiv.com/subscribe";
export const PRICE_NOTE = "Pricing on your discovery call";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: `https://www.bippibot.com${path}` },
    openGraph: { title: `${title} | BippiBot`, description, url: `https://www.bippibot.com${path}` },
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `https://www.bippibot.com${path}`,
    serviceType: name,
    provider: { "@type": "Organization", name: "BippiBot", url: "https://www.bippibot.com" },
    areaServed: [
      { "@type": "City", name: "Sanibel Island, FL" },
      { "@type": "City", name: "Las Vegas, NV" },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `https://www.bippibot.com${it.path}`,
    })),
  };
}

export function BookButton({
  label = "Book a free discovery call",
  variant = "primary",
  className = "",
}: {
  label?: string;
  variant?: "primary" | "outline" | "outlineLight";
  className?: string;
}) {
  const styles = {
    primary:
      "bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)] text-white shadow-lg shadow-blue-500/20 hover:opacity-90",
    outline: "border border-[var(--navy-900)] text-[var(--navy-900)] hover:bg-[var(--navy-900)] hover:text-white",
    outlineLight: "border border-white/40 text-white hover:bg-white hover:text-[var(--navy-900)]",
  }[variant];
  return (
    <Link
      href={BOOK_HREF}
      {...ctaTarget()}
      className={`inline-block rounded-full px-7 py-3.5 text-center text-sm font-semibold transition ${styles} ${className}`}
    >
      {label}
    </Link>
  );
}

export function Hero({
  eyebrow,
  title,
  sub,
  children,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  children?: React.ReactNode;
  crumbs?: { name: string; path: string }[];
}) {
  return (
    <section className="bg-[var(--navy-950)] py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 text-xs text-[var(--lavender-300)]/80">
            <ol className="flex flex-wrap items-center justify-center gap-2">
              <li>
                <Link href="/ai-agency" className="hover:text-white">
                  AI Agency
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.path} className="flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  <span aria-current="page">{c.name}</span>
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && (
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[var(--teal-500)]">{eyebrow}</p>
        )}
        <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">{title}</h1>
        {sub && <p className="mx-auto mt-5 max-w-2xl text-lg text-[var(--lavender-300)]">{sub}</p>}
        {children && <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">{children}</div>}
      </div>
    </section>
  );
}

export function Section({
  id,
  title,
  intro,
  tint = false,
  children,
}: {
  id?: string;
  title?: string;
  intro?: string;
  tint?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={tint ? "bg-[var(--tint-050)] py-16" : "py-16"}>
      <div className="mx-auto max-w-7xl px-6">
        {title && <h2 className="text-center text-3xl font-bold text-[var(--navy-900)]">{title}</h2>}
        {intro && <p className="mx-auto mt-3 max-w-2xl text-center text-[var(--slate-500)]">{intro}</p>}
        <div className={title ? "mt-10" : ""}>{children}</div>
      </div>
    </section>
  );
}

export function CheckList({ items, columns = 1 }: { items: string[]; columns?: 1 | 2 }) {
  return (
    <ul
      className={`mx-auto grid max-w-3xl gap-3 text-[var(--slate-500)] ${columns === 2 ? "sm:grid-cols-2" : ""}`}
    >
      {items.map((f) => (
        <li key={f} className="flex gap-3 rounded-xl border border-[var(--line-200)] bg-white px-4 py-3 text-sm sm:text-base">
          <span aria-hidden="true" className="font-bold text-[var(--teal-500)]">
            ✓
          </span>
          <span>{f}</span>
        </li>
      ))}
    </ul>
  );
}

export function Faq({ faqs }: { faqs: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-[var(--line-200)] rounded-2xl border border-[var(--line-200)] bg-white">
      {faqs.map((f) => (
        <details key={f.q} className="group px-6 py-4">
          <summary className="cursor-pointer list-none text-base font-semibold text-[var(--navy-900)] marker:hidden">
            <span className="flex items-center justify-between gap-4">
              {f.q}
              <span aria-hidden="true" className="text-[var(--blue-500)] transition group-open:rotate-45">
                +
              </span>
            </span>
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-[var(--slate-500)] sm:text-base">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function PriceNote({ className = "" }: { className?: string }) {
  return <p className={`text-base font-semibold text-[var(--navy-900)] ${className}`}>{PRICE_NOTE}</p>;
}

export function BottomCta({
  title,
  sub,
  secondary,
}: {
  title: string;
  sub?: string;
  secondary?: { href: string; label: string; external?: boolean };
}) {
  return (
    <section className="bg-[var(--navy-950)] py-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        {sub && <p className="mt-3 text-[var(--lavender-300)]">{sub}</p>}
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <BookButton />
          {secondary &&
            (secondary.external ? (
              <a
                href={secondary.href}
                target="_blank"
                rel="noopener"
                className="inline-block rounded-full border border-white/40 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-[var(--navy-900)]"
              >
                {secondary.label}
              </a>
            ) : (
              <Link
                href={secondary.href}
                className="inline-block rounded-full border border-white/40 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-[var(--navy-900)]"
              >
                {secondary.label}
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedLinks({ links }: { links: { href: string; label: string }[] }) {
  return (
    <nav aria-label="Related AI Agency pages" className="mx-auto mt-12 max-w-4xl text-center">
      <p className="text-sm font-semibold text-[var(--navy-900)]">More from the BippiBot AI Agency</p>
      <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="font-medium text-[var(--blue-500)] hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export const ALL_PAGES = [
  { href: "/ai-agency", label: "AI Agency overview" },
  { href: "/ai-agency/social-media", label: "AI Social Media Manager" },
  { href: "/ai-agency/video", label: "AI Video Studio" },
  { href: "/ai-agency/branding", label: "AI Brand Studio" },
  { href: "/ai-agency/seo-reviews", label: "Local Search, SEO & Reviews" },
  { href: "/ai-agency/ads", label: "Ad Creative & Campaigns" },
  { href: "/ai-agency/pricing", label: "Packages" },
  { href: "/ai-agency/how-it-works", label: "How it works" },
];

export function relatedExcept(path: string) {
  return ALL_PAGES.filter((p) => p.href !== path);
}
