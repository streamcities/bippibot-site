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

const PATH = "/ai-agency/ads";
const DESCRIPTION =
  "AI Ad Creative and Campaigns from BippiBot: ad copy options, image and video ad creative, audience and offer ideas, and campaign drafts in your own ad account. Nothing launches or spends without your approval.";

export const metadata = pageMetadata("AI Ad Creative and Campaigns", DESCRIPTION, PATH);

const INCLUDED = [
  "Ad copy options",
  "Image and video ad creative",
  "Audience and offer ideas",
  "Campaign drafts in your own ad account",
  "Weekly plain-English summary",
];

export default function AdsPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("AI Ad Creative & Campaigns", DESCRIPTION, PATH)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "AI Agency", path: "/ai-agency" },
          { name: "Ad Creative & Campaigns", path: PATH },
        ])}
      />

      <Hero
        crumbs={[{ name: "Ad Creative & Campaigns", path: PATH }]}
        eyebrow="AI Ad Creative & Campaigns"
        title="Better ads, without guessing what to say."
        sub="Ad copy and creative drafted by AI assistants, checked by a person, and approved by you before anything runs."
      >
        <BookButton />
      </Hero>

      <Section title="What's included">
        <CheckList items={INCLUDED} columns={2} />
        <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] p-6 text-center">
          <p className="text-[var(--slate-500)]">
            Ad spend is paid by you, directly to the ad platform. Nothing is launched or spent without your approval.
          </p>
        </div>
        <div className="mt-8 text-center">
          <PriceNote />
        </div>
        <RelatedLinks links={relatedExcept(PATH)} />
      </Section>

      <BottomCta title="Want ad creative made for your business?" />
    </>
  );
}
