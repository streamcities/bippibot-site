import type { Metadata } from "next";
import Link from "next/link";
import BippiBriefSignup from "@/components/blog/BippiBriefSignup";
import { ARTICLES, BLOG_CATEGORIES, SITE_URL, articlePath, categoryLabel, formatArticleDate } from "@/lib/blog";

export const metadata: Metadata = {
  title: "The Bippi Brief",
  description:
    "The Bippi Brief is BippiBot’s free email for local business owners, planned for every other Tuesday. It covers front desk and follow-up work, AI content and TikTok Shop videos, and useful AI for small businesses.",
  alternates: { canonical: `${SITE_URL}/bippi-brief` },
  openGraph: {
    title: "The Bippi Brief | BippiBot",
    description:
      "A short email every other Tuesday on front desk work, AI content and TikTok Shop, and useful AI for small businesses.",
    url: `${SITE_URL}/bippi-brief`,
    type: "website",
  },
};

export default function BippiBriefPage() {
  return (
    <>
      <section className="bg-[var(--navy-950)] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--teal-500)]">BippiBot newsletter</p>
          <h1 className="mt-3 text-4xl font-bold text-white sm:text-5xl">The Bippi Brief</h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--lavender-300)] sm:text-lg">
            A short email for owners of med spas, clinics, local service businesses, and realtors, planned for every other
            Tuesday. Each issue covers one practical job: front desk and follow-up work, AI content creation — including
            TikTok Shop product videos and short-form clips — or another useful way to apply AI in a small business.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <h2 className="text-2xl font-bold text-[var(--navy-900)]">What you’ll get</h2>
        <p className="mt-3 text-[17px] leading-7 text-[var(--navy-900)]/80">
          One topic per issue, written in plain language, plus a link to the full article on this site when there is one.
          This is BippiBot’s own newsletter. It is separate from our{" "}
          <Link href="/newsletters" className="font-semibold text-[var(--blue-500)] underline underline-offset-2">
            Client Newsletters
          </Link>{" "}
          service, which is a monthly newsletter we write for a practice to send to its own customers.
        </p>

        <h2 className="mt-10 text-2xl font-bold text-[var(--navy-900)]">Topics</h2>
        <ul className="mt-4 space-y-3">
          {BLOG_CATEGORIES.map((category) => (
            <li key={category.slug} className="rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] px-5 py-4">
              <p className="font-semibold text-[var(--navy-900)]">{category.label}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--slate-500)]">
                {category.slug === "front-desk-follow-up"
                  ? "Missed calls, intake, same-day follow-up, and the other work that sits at the front desk."
                  : category.slug === "ai-content-tiktok-shop"
                    ? "Product videos, short-form clips, and other AI-assisted content for shops and local brands, including TikTok Shop."
                    : "Practical uses of AI for owners and small teams, from weekly numbers to everyday tools."}
              </p>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 text-2xl font-bold text-[var(--navy-900)]">How we use sources</h2>
        <p className="mt-3 text-[17px] leading-7 text-[var(--navy-900)]/80">
          When an issue or article draws on research or another publication — for example a newsletter we are reading —
          we summarize it in our own words and credit it with a link. We do not copy someone else’s text or structure.
        </p>

        <div className="mt-10 rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-[var(--navy-900)]">Have Jay set it up</h2>
          <p className="mt-3 text-[17px] leading-7 text-[var(--navy-900)]/80">
            If something in The Bippi Brief or the AI Lab looks useful, but you&apos;d rather I build it for you, I can
            do that. Tell me what you want set up and we&apos;ll talk it through.
          </p>
          <p className="mt-5">
            <Link
              href="/done-for-you"
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)] px-6 py-3.5 text-center text-base font-semibold text-white transition hover:opacity-90 sm:w-auto sm:px-8"
            >
              Have Jay set it up
            </Link>
          </p>
        </div>

        <div className="mt-10">
          <BippiBriefSignup variant="page" />
        </div>

        <h2 className="mt-12 text-2xl font-bold text-[var(--navy-900)]">Recent articles</h2>
        <ul className="mt-4 space-y-4">
          {ARTICLES.map((article) => (
            <li key={article.slug}>
              <Link href={articlePath(article.slug)} className="group block">
                <p className="text-xs font-semibold uppercase tracking-wide text-[var(--blue-500)]">
                  {categoryLabel(article.category)}
                </p>
                <p className="mt-1 font-semibold text-[var(--navy-900)] group-hover:underline">{article.title}</p>
                <p className="text-sm text-[var(--slate-500)]">
                  <time dateTime={article.datePublished}>{formatArticleDate(article.datePublished)}</time>
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/blog" className="text-sm font-semibold text-[var(--blue-500)] underline underline-offset-2">
            See all articles
          </Link>
        </p>
      </section>
    </>
  );
}
