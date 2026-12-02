import type { ArticleSource } from "@/lib/blog";

/**
 * Sources convention for BippiBot articles:
 * - Summarize research and other publications in our own words.
 * - Credit them with a clear title and a working link.
 * - Never copy their text, structure, or checklists.
 * - If there are no external sources, omit this section.
 */
export default function ArticleSources({ sources }: { sources: ArticleSource[] }) {
  if (!sources.length) return null;

  return (
    <section className="mt-12 border-t border-[var(--line-200)] pt-8" aria-labelledby="article-sources-heading">
      <h2 id="article-sources-heading" className="text-2xl font-bold text-[var(--navy-900)]">
        Sources
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--slate-500)]">
        We summarize and link to research and other publications. We do not copy their text.
      </p>
      <ul className="mt-4 space-y-3">
        {sources.map((source) => (
          <li key={source.url} className="text-[var(--navy-900)]">
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--blue-500)] underline underline-offset-2 hover:opacity-90"
            >
              {source.title}
            </a>
            {source.note ? <p className="mt-1 text-sm leading-relaxed text-[var(--slate-500)]">{source.note}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
