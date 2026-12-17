import type { ReactNode } from "react";
import { parseMarkdown, type MdBlock } from "@/lib/markdown";

const linkClass = "font-semibold text-[var(--blue-500)] underline underline-offset-2 hover:opacity-90";

function safeHref(href: string): string | null {
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  try {
    const url = new URL(href);
    if (url.protocol === "http:" || url.protocol === "https:" || url.protocol === "mailto:") return href;
  } catch {
    return null;
  }
  return null;
}

export function renderInline(text: string): ReactNode[] {
  const pattern = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\))/g;
  const nodes: ReactNode[] = [];
  let last = 0;
  let key = 0;

  for (const match of text.matchAll(pattern)) {
    const index = match.index ?? 0;
    if (index > last) nodes.push(text.slice(last, index));

    if (match[2]) {
      nodes.push(
        <strong key={key} className="font-semibold text-[var(--navy-900)]">
          {match[2]}
        </strong>,
      );
    } else if (match[3]) {
      nodes.push(<em key={key}>{match[3]}</em>);
    } else if (match[4]) {
      nodes.push(
        <code key={key} className="rounded bg-[var(--tint-100)] px-1.5 py-0.5 font-mono text-[0.92em]">
          {match[4]}
        </code>,
      );
    } else if (match[5] && match[6]) {
      const href = safeHref(match[6]);
      if (!href) {
        nodes.push(match[0]);
      } else {
        const external = href.startsWith("http");
        nodes.push(
          <a
            key={key}
            href={href}
            className={linkClass}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {match[5]}
          </a>,
        );
      }
    }

    last = index + match[0].length;
    key += 1;
  }

  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function Block({ block, first }: { block: MdBlock; first: boolean }) {
  if (block.type === "heading") {
    const className = first
      ? "text-2xl font-bold text-[var(--navy-900)]"
      : block.level === 3
        ? "mt-8 text-xl font-semibold text-[var(--navy-900)]"
        : "mt-10 text-2xl font-bold text-[var(--navy-900)]";
    if (block.level === 3) {
      return <h3 className={className}>{renderInline(block.text)}</h3>;
    }
    return <h2 className={className}>{renderInline(block.text)}</h2>;
  }

  if (block.type === "ul" || block.type === "ol") {
    const List = block.type === "ul" ? "ul" : "ol";
    const listClass =
      block.type === "ul"
        ? "mt-4 list-disc space-y-2 pl-6 text-[17px] leading-7 text-[var(--navy-900)]/80"
        : "mt-4 list-decimal space-y-2 pl-6 text-[17px] leading-7 text-[var(--navy-900)]/80";
    return (
      <List className={first ? listClass.replace("mt-4", "mt-0") : listClass}>
        {block.items.map((item, index) => (
          <li key={index}>{renderInline(item)}</li>
        ))}
      </List>
    );
  }

  if (block.type === "quote") {
    return (
      <blockquote
        className={`${first ? "" : "mt-6"} border-l-4 border-[var(--teal-500)] bg-[var(--tint-050)] px-4 py-3 text-[17px] leading-7 text-[var(--navy-900)]`}
      >
        {renderInline(block.text)}
      </blockquote>
    );
  }

  if (block.type === "code") {
    return (
      <pre
        className={`${first ? "" : "mt-6"} overflow-x-auto whitespace-pre-wrap break-words rounded-2xl bg-[var(--navy-950)] p-5 font-mono text-sm leading-6 text-white`}
      >
        <code>{block.text}</code>
      </pre>
    );
  }

  return (
    <p className={`${first ? "" : "mt-4"} text-[17px] leading-7 text-[var(--navy-900)]/80`}>{renderInline(block.text)}</p>
  );
}

export default function MarkdownBody({ markdown }: { markdown: string }) {
  const blocks = parseMarkdown(markdown);
  return (
    <div>
      {blocks.map((block, index) => (
        <Block key={index} block={block} first={index === 0} />
      ))}
    </div>
  );
}
