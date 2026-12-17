import type { Metadata } from "next";
import Link from "next/link";
import AgencyNote from "@/components/ai-tips/AgencyNote";
import SignupBox from "@/components/ai-tips/SignupBox";
import { SITE_URL, formatTipDate, getPublishedTips, tipPath } from "@/lib/ai-tips";

const TITLE = "AI for Regular People";
const DESCRIPTION =
  "A running list of practical ways everyday people and small businesses use AI, written in plain English, with steps and a prompt you can try.";
const CANONICAL = `${SITE_URL}/ai-tips`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: CANONICAL },
  openGraph: {
    title: `${TITLE} | BippiBot`,
    description: DESCRIPTION,
    url: CANONICAL,
    type: "website",
    siteName: "BippiBot",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | BippiBot`,
    description: DESCRIPTION,
  },
};

export default function AiTipsIndexPage() {
  const tips = getPublishedTips();
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: TITLE,
    description: DESCRIPTION,
    url: CANONICAL,
    isPartOf: { "@type": "WebSite", name: "BippiBot", url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: tips.length,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      itemListElement: tips.map((tip, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: tip.title,
        url: `${SITE_URL}${tipPath(tip.slug)}`,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="bg-[var(--navy-950)] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--teal-500)]">Plain English AI</p>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">{TITLE}</h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--lavender-300)] sm:text-lg">
            This is a running list of practical ways everyday people and small businesses use AI. Each post is one job,
            in plain English: the notes to gather, the steps to follow, and a prompt you can try. The tool in these
            posts is an AI assistant. You read what it writes before you send it, post it, or cook it.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <SignupBox />

        <h2 className="mt-12 text-2xl font-bold text-[var(--navy-900)]">Newest first</h2>
        {tips.length ? (
          <ul className="mt-6 space-y-6">
            {tips.map((tip) => (
              <li key={tip.slug}>
                <article className="rounded-2xl border border-[var(--line-200)] bg-white p-6 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[var(--blue-500)]">{tip.audience}</p>
                  <h3 className="mt-2 text-2xl font-bold text-[var(--navy-900)]">
                    <Link href={tipPath(tip.slug)} className="hover:underline">
                      {tip.title}
                    </Link>
                  </h3>
                  <p className="mt-1 text-sm text-[var(--slate-500)]">
                    <time dateTime={tip.date}>{formatTipDate(tip.date)}</time>
                  </p>
                  <p className="mt-3 text-[var(--navy-900)]/80">{tip.description}</p>
                  <p className="mt-4">
                    <Link
                      href={tipPath(tip.slug)}
                      className="text-sm font-semibold text-[var(--blue-500)] underline underline-offset-2"
                    >
                      Read the tip
                    </Link>
                  </p>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-[17px] leading-7 text-[var(--navy-900)]/80">New tips will show up here.</p>
        )}

        <div className="mt-12">
          <AgencyNote />
        </div>
        <div className="mt-8">
          <SignupBox />
        </div>
      </section>
    </>
  );
}
