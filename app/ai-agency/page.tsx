import Link from "next/link";
import {
  ALL_PAGES,

  BRIEF_URL,
  BookButton,
  BottomCta,
  Hero,
  JsonLd,
  Section,
  breadcrumbJsonLd,
  faqJsonLd,
  pageMetadata,
  serviceJsonLd,
  Faq,
} from "./ui";

const PATH = "/ai-agency";
const DESCRIPTION =
  "BippiBot AI Agency: AI assistants write, design, and schedule your social posts, short videos, emails, and website updates. A person checks every piece, and nothing goes out until you approve it.";

export const metadata = pageMetadata(
  "AI Agency: Social Media, Video and Marketing by AI Assistants",
  DESCRIPTION,
  PATH,
);

const CARDS = [
  { title: "Social media", text: "A month of posts, captions, and graphics, ready for your OK.", href: "/ai-agency/social-media" },
  { title: "Short videos", text: "Vertical videos for Reels, TikTok, Shorts, and your website.", href: "/ai-agency/video" },
  { title: "Branding and logo", text: "A logo, colors, fonts, and a brand voice that sound like you.", href: "/ai-agency/branding" },
  { title: "Website", text: "The Smart Website: built, managed, and set up to capture leads.", href: "/packages" },
  { title: "Email and newsletters", text: "A monthly client newsletter, approved by you before every send.", href: "/newsletters" },
  { title: "Local search and SEO", text: "Steady work that helps local customers find you.", href: "/ai-agency/seo-reviews" },
  { title: "Reviews", text: "Review requests and draft replies to reviews, for your approval.", href: "/ai-agency/seo-reviews" },
  { title: "Ads", text: "Ad copy and creative, with campaign drafts in your own ad account.", href: "/ai-agency/ads" },
  { title: "Front desk", text: "An AI assistant that answers calls, texts, and chats for you.", href: "/virtual-employee" },
  { title: "Realtor listings", text: "Social on Steroids: a launch kit for your next listing.", href: "/social-on-steroids" },
];

const STEPS = [
  {
    title: "Tell us about your business.",
    text: "A short call or form about what you sell, who you serve, and how you sound.",
  },
  {
    title: "We build, you approve.",
    text: "Your AI assistants draft a month of content. You review it on your phone and approve, change, or skip each piece.",
  },
  {
    title: "It goes out and keeps going.",
    text: "Approved posts, emails, and videos go out on schedule. You get a plain-English report each month.",
  },
];

const WHY = [
  { title: "Fast drafts.", text: "AI assistants do the first draft, so ideas don't sit in a queue." },
  { title: "Simple packages.", text: "Clear packages instead of a custom proposal for every request." },
  { title: "Works around the clock.", text: "The assistants keep drafting nights and weekends." },
  { title: "Your brand, your approval.", text: "Everything carries your name, and nothing goes out without your yes." },
  { title: "A real person checks the work.", text: "A person reviews every piece before it reaches you." },
];

const COMPARE = [
  ["Who does the production work", "A human creative team", "AI assistants, checked by a person"],
  ["Pricing", "Often custom quotes", "Simple packages"],
  ["Availability", "Business hours", "Assistants work around the clock"],
  ["Approvals", "Varies", "Nothing posts or sends until you approve it"],
  ["Best for", "Big shoots, TV, print, large campaigns", "Steady monthly marketing for small businesses"],
];

const FAQS = [
  {
    q: "What is an AI agency?",
    a: "An AI agency does the marketing work a traditional creative agency does, like social posts, short videos, emails, and website updates, using AI assistants for the production work. At BippiBot, a person checks every piece, and you approve it before anything goes out.",
  },
  {
    q: "Will anything post or send without my approval?",
    a: "No. Nothing posts or sends until you approve it. You can approve, change, or skip each piece.",
  },
  {
    q: "Does a real person look at the work?",
    a: "Yes. A person checks every piece before it reaches you, and you have the final say.",
  },
  {
    q: "What doesn't the AI Agency do?",
    a: "On-site filming, photo shoots, TV and radio, and printing. If you need those, we'll tell you.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing is shared on your discovery call. Packages are month to month, and you approve everything.",
  },
];

export default function AiAgencyPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd("BippiBot AI Agency", DESCRIPTION, PATH)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "AI Agency", path: PATH }])} />
      <JsonLd data={faqJsonLd(FAQS)} />

      <Hero
        eyebrow="BippiBot AI Agency"
        title="Your marketing team, without the agency price tag."
        sub="AI assistants write, design, and schedule your posts, videos, emails, and website updates. A person checks every piece, and nothing goes out until you say yes."
      >
        <BookButton />
        <Link
          href="/ai-agency/pricing"
          className="inline-block rounded-full border border-white/40 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-[var(--navy-900)]"
        >
          See packages
        </Link>
      </Hero>

      <Section title="What we make for you" intro="Pick one service or combine a few. Every piece is checked by a person and approved by you.">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {CARDS.map((c) => (
            <li key={c.title}>
              <Link
                href={c.href}
                className="flex h-full flex-col rounded-2xl border border-[var(--line-200)] bg-white p-6 shadow-sm transition hover:border-[var(--blue-500)] hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-[var(--navy-900)]">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--slate-500)]">{c.text}</p>
                <span className="mt-4 text-sm font-semibold text-[var(--blue-500)]">Learn more →</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="How it works" tint>
        <ol className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-[var(--line-200)] bg-white p-7">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[var(--blue-500)] to-[var(--teal-500)] text-base font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[var(--navy-900)]">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--slate-500)]">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 text-center">
          <Link href="/ai-agency/how-it-works" className="text-sm font-semibold text-[var(--blue-500)] hover:underline">
            See every step, from first call to first post →
          </Link>
        </p>
      </Section>

      <Section title="Why an AI agency">
        <ul className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {WHY.map((w) => (
            <li key={w.title} className="rounded-2xl border border-[var(--line-200)] bg-white p-6">
              <h3 className="text-base font-bold text-[var(--navy-900)]">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--slate-500)]">{w.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Traditional agency vs. BippiBot AI Agency" tint>
        {/* Desktop table */}
        <div className="mx-auto hidden max-w-4xl overflow-hidden rounded-2xl border border-[var(--line-200)] bg-white md:block">
          <table className="w-full text-left text-sm">
            <thead className="bg-[var(--navy-950)] text-white">
              <tr>
                <th scope="col" className="px-5 py-4 font-semibold">
                  <span className="sr-only">Topic</span>
                </th>
                <th scope="col" className="px-5 py-4 font-semibold">Traditional agency</th>
                <th scope="col" className="px-5 py-4 font-semibold">BippiBot AI Agency</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line-200)]">
              {COMPARE.map(([topic, trad, bippi]) => (
                <tr key={topic}>
                  <th scope="row" className="px-5 py-4 font-semibold text-[var(--navy-900)]">{topic}</th>
                  <td className="px-5 py-4 text-[var(--slate-500)]">{trad}</td>
                  <td className="px-5 py-4 font-medium text-[var(--navy-900)]">{bippi}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Mobile stacked cards */}
        <ul className="space-y-4 md:hidden">
          {COMPARE.map(([topic, trad, bippi]) => (
            <li key={topic} className="rounded-2xl border border-[var(--line-200)] bg-white p-5">
              <p className="font-semibold text-[var(--navy-900)]">{topic}</p>
              <dl className="mt-3 space-y-2 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--slate-400)]">Traditional agency</dt>
                  <dd className="text-[var(--slate-500)]">{trad}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--teal-500)]">BippiBot AI Agency</dt>
                  <dd className="font-medium text-[var(--navy-900)]">{bippi}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="What we don't do">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--line-200)] bg-white p-8 text-center">
          <p className="text-[var(--slate-500)]">
            On-site filming, photo shoots, TV and radio, and printing. If you need those, we&apos;ll tell you.
          </p>
        </div>
      </Section>

      <Section title="Frequently asked questions" tint>
        <Faq faqs={FAQS} />
      </Section>

      <Section title="Learn as you go">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[var(--line-200)] bg-[var(--tint-100)] p-8 text-center">
          <h3 className="text-xl font-bold text-[var(--navy-900)]">The Bippi Brief</h3>
          <p className="mt-2 text-[var(--slate-500)]">Plain English AI for people who aren&apos;t tech people.</p>
          <a
            href={BRIEF_URL}
            target="_blank"
            rel="noopener"
            className="mt-6 inline-block rounded-full border border-[var(--navy-900)] px-7 py-3 text-sm font-semibold text-[var(--navy-900)] transition hover:bg-[var(--navy-900)] hover:text-white"
          >
            Subscribe to The Bippi Brief
          </a>
        </div>
        <nav aria-label="AI Agency pages" className="mx-auto mt-12 max-w-4xl text-center">
          <p className="text-sm font-semibold text-[var(--navy-900)]">Explore the AI Agency</p>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {ALL_PAGES.filter((p) => p.href !== PATH).map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-medium text-[var(--blue-500)] hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </Section>

      <BottomCta title="Want to see what a month of content looks like for your business?" />
    </>
  );
}
