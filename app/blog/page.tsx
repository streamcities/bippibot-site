import type { Metadata } from "next";
import Link from "next/link";
import BippiBriefSignup from "@/components/blog/BippiBriefSignup";
import {
  ARTICLES,
  BLOG_CATEGORIES,
  SITE_URL,
  articlePath,
  categoryLabel,
  formatArticleDate,
} from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Practical notes from BippiBot for local business owners: front desk and follow-up work, AI content and TikTok Shop videos, and useful AI for small businesses.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "Blog | BippiBot",
    description:
      "Practical notes from BippiBot for local business owners: front desk and follow-up work, AI content and TikTok Shop videos, and useful AI for small businesses.",
    url: `${SITE_URL}/blog`,
    type: "website",
  },
};

export default function BlogIndexPage() {
  return (
    <>
      <section className="bg-[var(--navy-950)] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--teal-500)]">BippiBot Blog</p>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">Notes for running a local business</h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--lavender-300)] sm:text-lg">
            We write about front desk and follow-up work, AI content creation — including TikTok Shop product videos and
            short-form clips — and other useful AI for small businesses. When we draw on research or another publication,
            we summarize it in our own words and link to the source.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <p className="text-sm font-semibold text-[var(--navy-900)]">Topics</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {BLOG_CATEGORIES.map((category) => (
            <li
              key={category.slug}
              className="rounded-full border border-[var(--line-200)] bg-[var(--tint-050)] px-3 py-1 text-sm font-medium text-[var(--navy-800)]"
            >
              {category.label}
            </li>
          ))}
        </ul>

        <ul className="mt-10 space-y-6">
          {[...ARTICLES]
            .sort((a, b) => b.datePublished.localeCompare(a.datePublished))
            .map((article) => (
            <li key={article.slug}>
              <article className="rounded-2xl border border-[var(--line-200)] bg-white p-6 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--blue-500)]">
                  {categoryLabel(article.category)}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[var(--navy-900)]">
                  <Link href={articlePath(article.slug)} className="hover:underline">
                    {article.title}
                  </Link>
                </h2>
                <p className="mt-1 text-sm text-[var(--slate-500)]">
                  <time dateTime={article.datePublished}>{formatArticleDate(article.datePublished)}</time>
                </p>
                {article.byline ? (
                  <p className="mt-1 text-sm font-medium text-[var(--navy-800)]">{article.byline}</p>
                ) : null}
                <p className="mt-3 text-[var(--navy-900)]/80">{article.description}</p>
                <p className="mt-4">
                  <Link
                    href={articlePath(article.slug)}
                    className="text-sm font-semibold text-[var(--blue-500)] underline underline-offset-2"
                  >
                    Read the article
                  </Link>
                </p>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <BippiBriefSignup variant="article" />
        </div>
      </section>
    </>
  );
}
