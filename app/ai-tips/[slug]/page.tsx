import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AgencyNote from "@/components/ai-tips/AgencyNote";
import MarkdownBody from "@/components/ai-tips/MarkdownBody";
import SignupBox from "@/components/ai-tips/SignupBox";
import { SITE_URL, formatTipDate, getPublishedTip, getPublishedTips, tipUrl } from "@/lib/ai-tips";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedTips().map((tip) => ({ slug: tip.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tip = getPublishedTip(slug);
  if (!tip) return { title: "Tip" };

  const url = tipUrl(tip.slug);
  return {
    title: tip.title,
    description: tip.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: tip.title,
      description: tip.description,
      url,
      siteName: "BippiBot",
      locale: "en_US",
      publishedTime: tip.date,
      modifiedTime: tip.date,
    },
    twitter: {
      card: "summary_large_image",
      title: tip.title,
      description: tip.description,
    },
  };
}

export default async function AiTipPage({ params }: PageProps) {
  const { slug } = await params;
  const tip = getPublishedTip(slug);
  if (!tip) notFound();

  const url = tipUrl(tip.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: tip.title,
        description: tip.description,
        datePublished: tip.date,
        dateModified: tip.date,
        inLanguage: "en-US",
        articleSection: tip.audience,
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: "BippiBot", url: SITE_URL },
        publisher: { "@type": "Organization", name: "BippiBot", url: SITE_URL },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "AI for Regular People", item: `${SITE_URL}/ai-tips` },
          { "@type": "ListItem", position: 3, name: tip.title, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article className="bg-white">
        <header className="bg-[var(--navy-950)] py-16 sm:py-20">
          <div className="mx-auto max-w-3xl px-6">
            <p className="text-sm text-[var(--lavender-300)]">
              <Link href="/ai-tips" className="hover:text-white">
                AI for Regular People
              </Link>
              <span aria-hidden="true"> / </span>
              <span>{tip.audience}</span>
            </p>
            <h1 className="mt-3 text-3xl font-bold text-white sm:text-5xl">{tip.title}</h1>
            <p className="mt-4 text-sm text-[var(--lavender-300)]">
              <time dateTime={tip.date}>{formatTipDate(tip.date)}</time>
              <span aria-hidden="true"> · </span>
              {tip.audience}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
          <MarkdownBody markdown={tip.body} />

          <p className="mt-10">
            <Link href="/ai-tips" className="text-sm font-semibold text-[var(--blue-500)] underline underline-offset-2">
              Back to AI for Regular People
            </Link>
          </p>

          <div className="mt-12 space-y-8">
            <AgencyNote />
            <SignupBox />
          </div>
        </div>
      </article>
    </>
  );
}
