export const SITE_URL = "https://www.bippibot.com";

export const BLOG_CATEGORIES = [
  { slug: "front-desk-follow-up", label: "Front Desk & Follow-up" },
  { slug: "ai-content-tiktok-shop", label: "AI Content & TikTok Shop" },
  { slug: "ai-for-small-business", label: "AI for Small Business" },
  { slug: "healthcare-technology", label: "Healthcare Technology" },
] as const;

export type BlogCategorySlug = (typeof BLOG_CATEGORIES)[number]["slug"];

export type ArticleSource = {
  title: string;
  url: string;
  /** Short note in our own words — never a pasted excerpt. */
  note?: string;
};

export type ArticleImage = {
  /** Responsive hero in /public, shown on the article page. */
  src: string;
  width: number;
  height: number;
  /** JPEG used for og:image, Twitter, and JSON-LD. Absolute URL is built from this path. */
  ogSrc: string;
  ogWidth: number;
  ogHeight: number;
  alt: string;
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  category: BlogCategorySlug;
  keywords: string;
  /** Exact kicker line, when the piece has one. */
  kicker?: string;
  /** Person credited on the article. Organization is used in schema when this is absent. */
  authorName?: string;
  /** Exact byline, including the leading "By". */
  byline?: string;
  image?: ArticleImage;
  /** External research we summarized and linked. Leave empty when the piece is original. */
  sources: ArticleSource[];
};

export const ARTICLES: Article[] = [
  {
    slug: "healthcare-ai-era",
    title: "Healthcare Has Entered the AI Era. So Why Are Medical Practices Still Operating Like It's 1995?",
    description:
      "Jay McCarthy on why medical practices still run referrals like it's 1995, what referral leakage costs, and how agentic AI can book the patient.",
    datePublished: "2026-12-16",
    dateModified: "2026-12-16",
    category: "healthcare-technology",
    keywords:
      "referral leakage, agentic AI, medical practice automation, AI referral management, healthcare fax workflows, The Bippi Brief",
    kicker: "The Bippi Brief | Healthcare Technology & AI Innovation",
    authorName: "Jay McCarthy",
    byline: "By Jay McCarthy, Founder of BippiBot",
    image: {
      src: "/blog/healthcare-ai-era-hero.webp",
      width: 1400,
      height: 788,
      ogSrc: "/blog/healthcare-ai-era-og.jpg",
      ogWidth: 1200,
      ogHeight: 676,
      alt: "Still Operating Like It's 1995? How AI Referral Automation Is Modernizing Medical Practices",
    },
    sources: [],
  },
  {
    slug: "when-the-front-desk-is-with-a-patient",
    title: "When your front desk is with a patient, who takes the next call?",
    description:
      "A practical look at missed calls in med spas and clinics: what happens when the front desk is busy, which jobs get left behind, and how to cover the gap without leaving patients or callers hanging.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    category: "front-desk-follow-up",
    keywords: "AI receptionist for med spa, medical spa missed calls, clinic front desk call handling",
    sources: [],
  },
  {
    slug: "same-day-follow-up-list",
    title: "A same-day follow-up list for leads that went quiet",
    description:
      "How to keep a short daily list of people who need a call or email today, so leads that went quiet don't sit in a stack of sticky notes until next week.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    category: "front-desk-follow-up",
    keywords: "automated lead follow-up for local businesses, same-day lead follow-up, missed lead follow-up",
    sources: [],
  },
  {
    slug: "monday-numbers-snapshot",
    title: "What to put in a Monday numbers snapshot if you run a local service business",
    description:
      "A short Monday checklist of the numbers a med spa, clinic, or local service owner can review in one place: bookings, no-shows, new leads, and follow-ups that are due.",
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    category: "ai-for-small-business",
    keywords: "weekly business report for small service business, Monday numbers snapshot, local business dashboard",
    sources: [],
  },
];

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug);
}

export function categoryLabel(slug: BlogCategorySlug): string {
  return BLOG_CATEGORIES.find((category) => category.slug === slug)?.label ?? slug;
}

export function articlePath(slug: string): string {
  return `/blog/${slug}`;
}

export function articleUrl(slug: string): string {
  return `${SITE_URL}/blog/${slug}`;
}

export function formatArticleDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
