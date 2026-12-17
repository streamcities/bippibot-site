import type { MetadataRoute } from "next";
import { getPublishedTips } from "@/lib/ai-tips";
import { ARTICLES } from "@/lib/blog";

const BASE_URL = "https://www.bippibot.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]; lastModified: string }[] = [
    { path: "", priority: 1, changeFrequency: "weekly", lastModified: "2026-08-19" },
    { path: "/packages", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-08-19" },
    { path: "/virtual-employee", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-08-19" },
    { path: "/real-estate-video", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-08-19" },
    { path: "/newsletters", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-08-19" },
    { path: "/social-on-steroids", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-08-19" },
    { path: "/ai-agency", priority: 0.9, changeFrequency: "monthly", lastModified: "2026-12-16" },
    { path: "/ai-agency/social-media", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-16" },
    { path: "/ai-agency/video", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-16" },
    { path: "/ai-agency/branding", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-16" },
    { path: "/ai-agency/seo-reviews", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-16" },
    { path: "/ai-agency/ads", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-16" },
    { path: "/ai-agency/pricing", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-16" },
    { path: "/ai-agency/how-it-works", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-16" },
    { path: "/blog", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-01" },
    { path: "/ai-tips", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-16" },
    { path: "/bippi-brief", priority: 0.8, changeFrequency: "weekly", lastModified: "2026-12-01" },
    { path: "/done-for-you", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-01" },
    { path: "/about-us", priority: 0.6, changeFrequency: "monthly", lastModified: "2026-08-19" },
    { path: "/contact-us", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-08-19" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-08-19" },
    { path: "/terms-and-conditions", priority: 0.2, changeFrequency: "yearly", lastModified: "2026-08-19" },
  ];

  const publishedTips = getPublishedTips();
  const newestTipDate = publishedTips[0]?.date ?? "2026-12-16";

  const pages = routes.map((r) => ({
    url: `${BASE_URL}${r.path}`,
    lastModified: new Date(r.path === "/ai-tips" ? newestTipDate : r.lastModified),
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));

  const articles = ARTICLES.map((article) => ({
    url: `${BASE_URL}/blog/${article.slug}`,
    lastModified: new Date(article.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const tips = publishedTips.map((tip) => ({
    url: `${BASE_URL}/ai-tips/${tip.slug}`,
    lastModified: new Date(tip.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...pages, ...articles, ...tips];
}
