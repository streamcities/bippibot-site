import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleSources from "@/components/blog/ArticleSources";
import { ARTICLE_BODIES, ARTICLE_FAQS } from "@/components/blog/ArticleBodies";
import BlogLeadForm from "@/components/blog/BlogLeadForm";
import BippiBriefSignup from "@/components/blog/BippiBriefSignup";
import {
  ARTICLES,
  SITE_URL,
  articleUrl,
  categoryLabel,
  formatArticleDate,
  getArticle,
} from "@/lib/blog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: "Article" };
  const url = articleUrl(article.slug);
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticle(slug);
  const Body = ARTICLE_BODIES[slug];
  const faqs = ARTICLE_FAQS[slug] ?? [];
  if (!article || !Body) notFound();

  const url = articleUrl(article.slug);
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: article.title,
        description: article.description,
        datePublished: article.datePublished,
        dateModified: article.dateModified,
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: "BippiBot", url: SITE_URL },
        publisher: { "@type": "Organization", name: "BippiBot", url: SITE_URL },
        articleSection: categoryLabel(article.category),
        keywords: article.keywords,
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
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
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
              <span aria-hidden="true"> / </span>
              <span>{categoryLabel(article.category)}</span>
            </p>
            <h1 className="mt-3 text-3xl font-bold text-white sm:text-5xl">{article.title}</h1>
            <p className="mt-4 text-sm text-[var(--lavender-300)]">
              <time dateTime={article.datePublished}>{formatArticleDate(article.datePublished)}</time>
              <span aria-hidden="true"> · </span>
              {categoryLabel(article.category)}
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
          <Body />

          {faqs.length ? (
            <section className="mt-12 border-t border-[var(--line-200)] pt-8" aria-labelledby="article-faq-heading">
              <h2 id="article-faq-heading" className="text-2xl font-bold text-[var(--navy-900)]">
                Common questions
              </h2>
              <dl className="mt-6 space-y-6">
                {faqs.map((faq) => (
                  <div key={faq.question}>
                    <dt className="text-lg font-semibold text-[var(--navy-900)]">{faq.question}</dt>
                    <dd className="mt-2 text-[17px] leading-7 text-[var(--navy-900)]/80">{faq.answer}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          <ArticleSources sources={article.sources} />

          <div className="mt-12 space-y-8">
            <BlogLeadForm articleTitle={article.title} articleSlug={article.slug} />
            <BippiBriefSignup variant="article" />
          </div>
        </div>
      </article>
    </>
  );
}
