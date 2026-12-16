import Link from "next/link";
import {
  PRICE_NOTE,
  BookButton,
  BottomCta,
  Hero,
  JsonLd,
  RelatedLinks,
  Section,
  breadcrumbJsonLd,
  pageMetadata,
  relatedExcept,
} from "../ui";

const PATH = "/ai-agency/pricing";
const DESCRIPTION =
  "BippiBot AI Agency packages: brand studio, social media manager, short videos, local search and reviews, ad creative, plus website, newsletter, front desk, and realtor options. Pricing on your discovery call.";

export const metadata = pageMetadata("AI Agency Packages", DESCRIPTION, PATH);

type Row = { name: string; tier?: string; detail: string; href?: string; linkLabel?: string };

const ROWS: Row[] = [
  { name: "AI Brand Studio", tier: "One-time", detail: "Voice guide, logo concepts, colors and fonts, brand guide, social profile kit", href: "/ai-agency/branding", linkLabel: "See AI Brand Studio" },
  { name: "AI Social Media Manager", tier: "Starter", detail: "Posts on 2 platforms, captions, graphics, calendar, approval queue", href: "/ai-agency/social-media", linkLabel: "See AI Social Media Manager" },
  { name: "AI Social Media Manager", tier: "Growth", detail: "Posts on 3 platforms, short videos each month, draft comment and message replies, monthly report" },
  { name: "AI Social Media Manager", tier: "Pro", detail: "More frequent posting, more short videos, monthly newsletter, review requests and reply drafts" },
  { name: "AI Video Studio", tier: "Add-on", detail: "Short vertical videos from photos and clips you already have", href: "/ai-agency/video", linkLabel: "See AI Video Studio" },
  { name: "AI Smart Website", tier: "Existing package", detail: "A small-business website with chat, booking, and lead capture", href: "/packages", linkLabel: "See Smart Website on Automation Packages" },
  { name: "AI Email & Newsletter", tier: "Existing package", detail: "A monthly client newsletter, approved by you before every send", href: "/newsletters", linkLabel: "See Client Newsletters" },
  { name: "AI Local Search & SEO", tier: "Monthly", detail: "Google Business Profile post drafts, page titles and descriptions, local FAQ content, monthly report", href: "/ai-agency/seo-reviews", linkLabel: "See Local Search, SEO & Reviews" },
  { name: "AI Reviews & Reputation", tier: "Add-on", detail: "Review requests after visits, draft replies to reviews", href: "/ai-agency/seo-reviews", linkLabel: "See Local Search, SEO & Reviews" },
  { name: "AI Ad Creative & Campaigns", tier: "Monthly", detail: "Ad copy and creative, campaign drafts in your own ad account, weekly summary. Ad spend is separate.", href: "/ai-agency/ads", linkLabel: "See Ad Creative & Campaigns" },
  { name: "Virtual Front Desk", tier: "Existing package", detail: "An AI assistant that answers calls, texts, and website chats, and books appointments", href: "/virtual-employee", linkLabel: "See Virtual Employee" },
  { name: "AI Agency Complete", tier: "Bundle", detail: "Social media, newsletter, reviews, and local search posts, with a monthly report" },
  { name: "Social on Steroids", tier: "For realtors", detail: "A launch kit for your next listing", href: "/social-on-steroids", linkLabel: "See Social on Steroids" },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "AI Agency", path: "/ai-agency" },
          { name: "Packages", path: PATH },
        ])}
      />

      <Hero
        crumbs={[{ name: "Packages", path: PATH }]}
        eyebrow="BippiBot AI Agency"
        title="Packages that fit your business. Pricing on your discovery call."
        sub="Month to month. You approve everything. Ad spend is separate."
      >
        <BookButton />
      </Hero>

      <Section>
        {/* Desktop table */}
        <div className="mx-auto hidden max-w-5xl overflow-hidden rounded-2xl border border-[var(--line-200)] bg-white md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--navy-950)] text-white">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">Package</th>
                <th scope="col" className="px-5 py-4 font-semibold">What&apos;s included</th>
                <th scope="col" className="px-5 py-4 font-semibold">Price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line-200)]">
              {ROWS.map((r) => (
                <tr key={r.name + (r.tier ?? "")}>
                  <th scope="row" className="px-5 py-4 align-top">
                    <span className="block font-semibold text-[var(--navy-900)]">{r.name}</span>
                    {r.tier && <span className="block text-xs font-medium text-[var(--blue-500)]">{r.tier}</span>}
                  </th>
                  <td className="px-5 py-4 align-top text-[var(--slate-500)]">
                    {r.detail}
                    {r.href && (
                      <>
                        {" "}
                        <Link href={r.href} className="font-semibold text-[var(--blue-500)] hover:underline">
                          {r.linkLabel} →
                        </Link>
                      </>
                    )}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 align-top font-semibold text-[var(--navy-900)]">{PRICE_NOTE}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <ul className="space-y-4 md:hidden">
          {ROWS.map((r) => (
            <li key={r.name + (r.tier ?? "")} className="rounded-2xl border border-[var(--line-200)] bg-white p-5">
              <p className="font-semibold text-[var(--navy-900)]">{r.name}</p>
              {r.tier && <p className="text-xs font-medium text-[var(--blue-500)]">{r.tier}</p>}
              <p className="mt-2 text-sm text-[var(--slate-500)]">{r.detail}</p>
              {r.href && (
                <Link href={r.href} className="mt-2 inline-block text-sm font-semibold text-[var(--blue-500)] hover:underline">
                  {r.linkLabel} →
                </Link>
              )}
              <p className="mt-3 text-sm font-semibold text-[var(--navy-900)]">{PRICE_NOTE}</p>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-[var(--slate-500)]">
          Month to month. You approve everything. Ad spend is separate.
        </p>
        <p className="mx-auto mt-3 max-w-3xl text-center text-sm text-[var(--slate-500)]">
          Looking for automation pricing, like the AI receptionist and customer reactivation?{" "}
          <Link href="/packages" className="font-semibold text-[var(--blue-500)] hover:underline">
            See Automation Packages
          </Link>
          .
        </p>
        <RelatedLinks links={relatedExcept(PATH)} />
      </Section>

      <BottomCta title="Want a package picked for your business?" sub="We'll go over options and pricing on a free discovery call." />
    </>
  );
}
