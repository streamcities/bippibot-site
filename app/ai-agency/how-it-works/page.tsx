import {
  BRIEF_URL,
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

const PATH = "/ai-agency/how-it-works";
const DESCRIPTION =
  "How the BippiBot AI Agency works: discovery call, brand setup, first month drafted by AI assistants, your approval, scheduled posting, and a monthly report and tune-up.";

export const metadata = pageMetadata("How the AI Agency Works", DESCRIPTION, PATH);

const STEPS = [
  { title: "Discovery call", text: "A short call about what you sell, who you serve, and how you sound." },
  { title: "Brand setup", text: "We learn your voice and colors, and connect only the accounts you choose to connect." },
  { title: "First month drafted", text: "Your AI assistants draft the first month of content, and a person checks it." },
  { title: "You approve", text: "Review each piece on your phone. Approve it, ask for a change, or skip it." },
  { title: "Scheduled and posted", text: "Approved posts, emails, and videos go out on schedule." },
  { title: "Monthly report and tune-up", text: "You get a plain-English report each month, and we adjust based on what you tell us." },
];

export default function HowItWorksPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "AI Agency", path: "/ai-agency" },
          { name: "How it works", path: PATH },
        ])}
      />

      <Hero
        crumbs={[{ name: "How it works", path: PATH }]}
        eyebrow="BippiBot AI Agency"
        title="From first call to first post, here's how it works."
      >
        <BookButton />
        <a
          href={BRIEF_URL}
          target="_blank"
          rel="noopener"
          className="inline-block rounded-full border border-white/40 px-7 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-white hover:text-[var(--navy-900)]"
        >
          Subscribe to The Bippi Brief
        </a>
      </Hero>

      <Section>
        <ol className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="rounded-2xl border border-[var(--line-200)] bg-white p-7 shadow-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[var(--blue-500)] to-[var(--teal-500)] text-base font-bold text-white">
                {i + 1}
              </span>
              <h2 className="mt-4 text-lg font-bold text-[var(--navy-900)]">{s.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--slate-500)]">{s.text}</p>
            </li>
          ))}
        </ol>
        <RelatedLinks links={relatedExcept(PATH)} />
      </Section>

      <BottomCta
        title="Ready to start with a first call?"
        secondary={{ href: BRIEF_URL, label: "Subscribe to The Bippi Brief", external: true }}
      />
    </>
  );
}
