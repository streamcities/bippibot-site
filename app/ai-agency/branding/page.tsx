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

const PATH = "/ai-agency/branding";
const DESCRIPTION =
  "AI Brand Studio from BippiBot: a positioning line, brand voice guide, logo concepts, colors and fonts, a simple brand guide, and a social profile kit for your business. Two rounds of revisions.";

export const metadata = pageMetadata("AI Brand Studio: Logo, Colors and Brand Voice", DESCRIPTION, PATH);

const INCLUDED = [
  "Short brand questionnaire",
  "Positioning line",
  "Brand voice guide",
  "Logo concepts",
  "Colors and fonts",
  "A simple brand guide",
  "Social profile kit",
  "Two rounds of revisions",
];

export default function BrandingPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("AI Brand Studio", DESCRIPTION, PATH)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "AI Agency", path: "/ai-agency" },
          { name: "AI Brand Studio", path: PATH },
        ])}
      />

      <Hero
        crumbs={[{ name: "AI Brand Studio", path: PATH }]}
        eyebrow="AI Brand Studio"
        title="A look and a voice for your business, ready in days."
        sub="Logo concepts, colors, fonts, and a brand voice guide, drafted by AI assistants and refined by a person, so everything you post looks and sounds like you."
      >
        <BookButton label="Start with a discovery call" />
      </Hero>

      <Section title="What's included" intro="A one-time package.">
        <CheckList items={INCLUDED} columns={2} />
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <PriceNote />
          <div className="mt-6">
            <BookButton label="Start with a discovery call" variant="outline" />
          </div>
        </div>
        <RelatedLinks links={relatedExcept(PATH)} />
      </Section>

      <BottomCta title="Starting fresh, or refreshing a look you already have?" sub="Tell us about your business on a free discovery call." />
    </>
  );
}
