import type { Metadata } from "next";
import Image from "next/image";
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
  const image = article.image
    ? {
        url: `${SITE_URL}${article.image.ogSrc}`,
        width: article.image.ogWidth,
        height: article.image.ogHeight,
        alt: article.image.alt,
        type: "image/jpeg",
      }
    : null;
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: "BippiBot",
      title: article.title,
      description: article.description,
      url,
      publishedTime: article.datePublished,
      modifiedTime: article.dateModified,
      ...(article.authorName ? { authors: [article.authorName] } : {}),
      ...(image ? { images: [image] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
      ...(image ? { images: [{ url: image.url, alt: image.alt, width: image.width, height: image.height }] } : {}),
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
  const graph: Record<string, unknown>[] = [
    {
      "@type": article.authorName ? "BlogPosting" : "Article",
      headline: article.title,
      description: article.description,
      datePublished: article.datePublished,
      dateModified: article.dateModified,
      mainEntityOfPage: url,
      url,
      ...(article.image
        ? {
            image: {
              "@type": "ImageObject",
              url: `${SITE_URL}${article.image.ogSrc}`,
              width: article.image.ogWidth,
              height: article.image.ogHeight,
            },
          }
        : {}),
      author: article.authorName
        ? { "@type": "Person", name: article.authorName }
        : { "@type": "Organization", name: "BippiBot", url: SITE_URL },
      publisher: { "@type": "Organization", name: "BippiBot", url: SITE_URL },
      articleSection: categoryLabel(article.category),
      keywords: article.keywords,
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];
  if (faqs.length) {
    graph.splice(1, 0, {
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    });
  }
  const schema = {
    "@context": "https://schema.org",
    "@graph": graph,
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
            {article.kicker ? (
              <p className="mt-4 text-sm font-semibold text-[var(--teal-500)]">{article.kicker}</p>
            ) : null}
            <h1 className="mt-3 text-3xl font-bold text-white sm:text-5xl">{article.title}</h1>
            {article.byline ? <p className="mt-4 text-base text-white">{article.byline}</p> : null}
            <p className="mt-4 text-sm text-[var(--lavender-300)]">
              <time dateTime={article.datePublished}>{formatArticleDate(article.datePublished)}</time>
              <span aria-hidden="true"> · </span>
              {categoryLabel(article.category)}
            </p>
          </div>
        </header>

        {article.image ? (
          <figure className="mx-auto max-w-5xl px-6 pt-10 sm:pt-12">
            <Image
              src={article.image.src}
              alt={article.image.alt}
              width={article.image.width}
              height={article.image.height}
              priority
              sizes="(min-width: 64rem) 64rem, 100vw"
              className="h-auto w-full rounded-2xl border border-[var(--line-200)]"
            />
          </figure>
        ) : null}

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
