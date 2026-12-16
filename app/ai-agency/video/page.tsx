import Link from "next/link";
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

const PATH = "/ai-agency/video";
const DESCRIPTION =
  "AI Video Studio from BippiBot: short vertical videos for Reels, TikTok, Shorts, and your website, made from photos you already have. Scripts, captions, and your logo and colors included.";

export const metadata = pageMetadata("AI Video Studio: Short Videos for Your Business", DESCRIPTION, PATH);

const INCLUDED = [
  "Scripts",
  "On-screen captions",
  "Text overlays",
  "Optional voiceover",
  "Your logo and colors",
  "Vertical and square cuts",
];

export default function VideoPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("AI Video Studio", DESCRIPTION, PATH)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "AI Agency", path: "/ai-agency" },
          { name: "AI Video Studio", path: PATH },
        ])}
      />

      <Hero
        crumbs={[{ name: "AI Video Studio", path: PATH }]}
        eyebrow="AI Video Studio"
        title="Short videos for your business, made from photos you already have."
        sub="Vertical videos for Reels, TikTok, Shorts, and your website. No film crew, no editing software."
      >
        <BookButton />
      </Hero>

      <Section title="What's included">
        <CheckList items={INCLUDED} columns={2} />
        <div className="mx-auto mt-8 max-w-3xl text-center">
          <PriceNote />
          <p className="mt-4 text-sm text-[var(--slate-500)]">
            <span className="font-semibold text-[var(--navy-900)]">Not included:</span> on-site filming and drone footage.
          </p>
          <p className="mt-2 text-sm text-[var(--slate-500)]">
            AI-made visuals are labeled as AI where the platform requires it.
          </p>
        </div>
      </Section>

      <Section title="Realtors" tint>
        <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--line-200)] bg-white p-8 text-center">
          <p className="text-[var(--slate-500)]">
            Marketing a listing? See{" "}
            <Link href="/social-on-steroids" className="font-semibold text-[var(--blue-500)] hover:underline">
              Social on Steroids
            </Link>{" "}
            and the{" "}
            <Link href="/real-estate-video" className="font-semibold text-[var(--blue-500)] hover:underline">
              Real Estate Walkthrough Video
            </Link>
            .
          </p>
        </div>
        <RelatedLinks links={relatedExcept(PATH)} />
      </Section>

      <BottomCta title="Want to see a short video made for your business?" />
    </>
  );
}
