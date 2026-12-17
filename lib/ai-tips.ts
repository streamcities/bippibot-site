import fs from "node:fs";
import path from "node:path";
import { SITE_URL, formatArticleDate } from "@/lib/blog";

export { SITE_URL };
export const formatTipDate = formatArticleDate;

export type AiTip = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD. */
  date: string;
  audience: string;
  description: string;
  draft: boolean;
  body: string;
};

const TIPS_DIR = path.join(process.cwd(), "content", "ai-tips");
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

type FrontValue = string | boolean;

function parseFrontmatter(raw: string, file: string): { data: Record<string, FrontValue>; body: string } {
  const normalized = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(normalized);
  if (!match) {
    throw new Error(`${file}: start the file with YAML frontmatter between --- lines.`);
  }

  const data: Record<string, FrontValue> = {};
  for (const line of match[1].split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const splitAt = line.indexOf(":");
    if (splitAt === -1) {
      throw new Error(`${file}: frontmatter line needs a colon: ${line}`);
    }
    const key = line.slice(0, splitAt).trim();
    let value: FrontValue = line.slice(splitAt + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"') && value.length >= 2) ||
      (value.startsWith("'") && value.endsWith("'") && value.length >= 2)
    ) {
      value = value.slice(1, -1);
    }
    if (value === "true") value = true;
    else if (value === "false") value = false;
    data[key] = value;
  }

  return { data, body: normalized.slice(match[0].length).trim() };
}

function requireString(data: Record<string, FrontValue>, key: string, file: string): string {
  const value = data[key];
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`${file}: frontmatter field "${key}" is required.`);
  }
  return value.trim();
}

function isRealIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function readTip(filePath: string): AiTip {
  const file = path.basename(filePath);
  const slug = file.replace(/\.md$/, "");
  if (!SLUG_RE.test(slug)) {
    throw new Error(`${file}: rename the file to a lowercase slug, like weekly-special.md.`);
  }

  const { data, body } = parseFrontmatter(fs.readFileSync(filePath, "utf8"), file);
  if (!body) {
    throw new Error(`${file}: write the post under the frontmatter.`);
  }

  const title = requireString(data, "title", file);
  const date = requireString(data, "date", file);
  if (!isRealIsoDate(date)) {
    throw new Error(`${file}: date must be a real calendar day in YYYY-MM-DD form.`);
  }

  const audienceValue = data.audience ?? data.category;
  if (typeof audienceValue !== "string" || !audienceValue.trim()) {
    throw new Error(`${file}: frontmatter field "audience" is required (category is also accepted).`);
  }

  const description = requireString(data, "description", file);
  const draft = data.draft;
  if (draft !== undefined && draft !== true && draft !== false) {
    throw new Error(`${file}: draft must be true or false.`);
  }

  return {
    slug,
    title,
    date,
    audience: audienceValue.trim(),
    description,
    draft: draft === true,
    body,
  };
}

/** Newest date first. Same-day posts are ordered by slug, A to Z. */
export function compareTips(a: Pick<AiTip, "date" | "slug">, b: Pick<AiTip, "date" | "slug">): number {
  if (a.date !== b.date) return a.date < b.date ? 1 : -1;
  if (a.slug !== b.slug) return a.slug < b.slug ? -1 : 1;
  return 0;
}

export function getAllTips(): AiTip[] {
  if (!fs.existsSync(TIPS_DIR)) {
    throw new Error(`Missing content directory: ${TIPS_DIR}`);
  }

  const files = fs
    .readdirSync(TIPS_DIR)
    .filter((name) => name.endsWith(".md") && name.toLowerCase() !== "readme.md")
    .sort();

  return files.map((name) => readTip(path.join(TIPS_DIR, name))).sort(compareTips);
}

export function getPublishedTips(): AiTip[] {
  return getAllTips().filter((tip) => !tip.draft);
}

export function getPublishedTip(slug: string): AiTip | undefined {
  return getPublishedTips().find((tip) => tip.slug === slug);
}

export function tipPath(slug: string): string {
  return `/ai-tips/${slug}`;
}

export function tipUrl(slug: string): string {
  return `${SITE_URL}/ai-tips/${slug}`;
}
