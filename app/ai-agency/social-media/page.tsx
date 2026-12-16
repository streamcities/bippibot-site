import {
  BookButton,
  BottomCta,
  CheckList,
  Faq,
  Hero,
  JsonLd,
  PriceNote,
  RelatedLinks,
  Section,
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  relatedExcept,
  serviceJsonLd,
} from "../ui";

const PATH = "/ai-agency/social-media";
const DESCRIPTION =
  "AI Social Media Manager from BippiBot: a month of posts, captions, graphics, and short videos made for your business. A person checks every piece, and nothing posts until you approve it.";

export const metadata = pageMetadata("AI Social Media Manager: Posts You Approve", DESCRIPTION, PATH);

const INCLUDED = [
  "Monthly content calendar",
  "Graphics and carousels",
  "Captions",
  "Short vertical videos",
  "Scheduling to your channels after you approve",
  "Draft replies to comments and messages, for your approval",
  "Monthly plain-English report",
];

const TIERS = [
  {
    name: "Starter",
    items: ["Posts on 2 platforms", "Captions", "Graphics", "Content calendar", "Approval queue"],
  },
  {
    name: "Growth",
    items: [
      "Posts on 3 platforms",
      "Short videos each month",
      "Draft comment and message replies",
      "Monthly report",
    ],
  },
  {
    name: "Pro",
    items: [
      "More frequent posting",
      "More short videos",
      "Monthly newsletter",
      "Review requests and reply drafts",
    ],
  },
];

const PROMISES = ["You approve every post", "Your brand, not ours", "Month to month"];

const FAQS = [
  { q: "Does anything post without my approval?", a: "No. Every post waits for your yes." },
  {
    q: "Will it sound like my business?",
    a: "We learn your voice, services, and customers first, and you approve every word.",
  },
  {
    q: "Do I need to send photos?",
    a: "Photos you already have help. We can also create graphics and AI-assisted visuals for you.",
  },
  { q: "Which platforms?", a: "We'll confirm the platforms you use on the discovery call." },
  { q: "Can I cancel?", a: "Month to month." },
];

export default function SocialMediaPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("AI Social Media Manager", DESCRIPTION, PATH)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "AI Agency", path: "/ai-agency" },
          { name: "AI Social Media Manager", path: PATH },
        ])}
      />
      <JsonLd data={faqJsonLd(FAQS)} />

      <Hero
        crumbs={[{ name: "AI Social Media Manager", path: PATH }]}
        eyebrow="AI Social Media Manager"
        title="Social media, handled. You just approve."
        sub="A month of posts, captions, and short videos made for your business, ready for your OK."
      >
        <BookButton />
      </Hero>

      <section aria-label="Our promises" className="border-b border-[var(--line-200)] bg-[var(--tint-050)]">
        <ul className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-3 px-6 py-5 text-sm font-semibold text-[var(--navy-900)] sm:flex-row sm:gap-10">
          {PROMISES.map((p) => (
            <li key={p} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-[var(--teal-500)]">✓</span>
              {p}
            </li>
          ))}
        </ul>
      </section>

      <Section title="What's included">
        <CheckList items={INCLUDED} columns={2} />
      </Section>

      <Section title="Choose a tier" intro="We'll recommend a tier on your discovery call." tint>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TIERS.map((t) => (
            <div key={t.name} className="flex flex-col rounded-2xl border border-[var(--line-200)] bg-white p-8 shadow-sm">
              <span className="text-xs font-semibold uppercase tracking-wide text-[var(--blue-500)]">Monthly</span>
              <h3 className="mt-2 text-2xl font-bold text-[var(--navy-900)]">{t.name}</h3>
              <PriceNote className="mt-4" />
              <ul className="mt-6 flex-1 space-y-3 text-sm text-[var(--slate-500)]">
                {t.items.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden="true" className="text-[var(--teal-500)]">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <BookButton variant="outline" className="mt-8" />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Frequently asked questions">
        <Faq faqs={FAQS} />
        <RelatedLinks links={relatedExcept(PATH)} />
      </Section>

      <BottomCta title="Ready to hand off your social media?" sub="Tell us about your business on a free discovery call." />
    </>
  );
}
