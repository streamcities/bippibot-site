import {
  BookButton,
  BottomCta,
  CheckList,
  Hero,
  JsonLd,
  PriceNote,
  RelatedLinks,
  Section,
  breadcrumbJsonLd,
  pageMetadata,
  relatedExcept,
  serviceJsonLd,
} from "../ui";

const PATH = "/ai-agency/seo-reviews";
const DESCRIPTION =
  "AI Local Search, SEO and Reviews from BippiBot: Google Business Profile post drafts, page titles and descriptions, local FAQ content, review requests, and draft replies to reviews, all approved by you.";

export const metadata = pageMetadata("AI Local Search, SEO and Reviews for Small Businesses", DESCRIPTION, PATH);

const INCLUDED = [
  "Google Business Profile post drafts, for your approval",
  "Website page titles and descriptions",
  "Local FAQ content",
  "Review requests after visits",
  "Draft replies to reviews",
  "Monthly visibility report",
];

export default function SeoReviewsPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("AI Local Search, SEO & Reviews", DESCRIPTION, PATH)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "AI Agency", path: "/ai-agency" },
          { name: "Local Search, SEO & Reviews", path: PATH },
        ])}
      />

      <Hero
        crumbs={[{ name: "Local Search, SEO & Reviews", path: PATH }]}
        eyebrow="AI Local Search, SEO & Reviews"
        title="Help local customers find you, and trust what they read."
        sub="Steady, behind-the-scenes work on your local search presence and your reviews, drafted by AI assistants, checked by a person, and approved by you."
      >
        <BookButton />
      </Hero>

      <Section title="What's included">
        <CheckList items={INCLUDED} columns={2} />
        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] p-6 text-center">
          <p className="font-semibold text-[var(--navy-900)]">
            No one can promise a #1 spot on Google. We do the steady work that helps you get found.
          </p>
        </div>
        <div className="mt-8 text-center">
          <PriceNote />
        </div>
        <RelatedLinks links={relatedExcept(PATH)} />
      </Section>

      <BottomCta title="Want more local customers to find your business?" />
    </>
  );
}
