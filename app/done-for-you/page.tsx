import type { Metadata } from "next";
import Link from "next/link";
import { BOOKING_URL, CONTACT_FORM_ID, ctaHref, ctaTarget } from "@/lib/booking";
import { SITE_URL } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Done for you",
  description:
    "Rather have Jay build it for you? Book a call to talk through a done-for-you setup: AI virtual employees, front-desk and missed-call bots, automations, and everyday-life bots.",
  alternates: { canonical: `${SITE_URL}/done-for-you` },
  openGraph: {
    title: "Done for you | BippiBot",
    description:
      "If you want something from The Bippi Brief set up for you, book a call with Jay.",
    url: `${SITE_URL}/done-for-you`,
    type: "website",
  },
};

const BOOK_HREF = ctaHref(`/contact-us#${CONTACT_FORM_ID}`, "done-for-you", "book-a-call");

export default function DoneForYouPage() {
  return (
    <>
      <section className="bg-[var(--navy-950)] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-[var(--teal-500)]">Done for you</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
            Rather have me build it for you?
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[var(--lavender-300)] sm:text-lg">
            I&apos;m Jay. If you read something in The Bippi Brief — or in the AI Lab — and you want it running without
            having to set it up yourself, that&apos;s the work I do.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[var(--lavender-300)] sm:text-lg">
            Tell me what you want off your plate. We&apos;ll talk it through and see whether I can build it for you.
          </p>
        </div>
      </section>

      <section className="px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-bold text-[var(--navy-900)]">What I can set up</h2>
          <ul className="mt-6 space-y-4">
            <li className="rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] px-5 py-4 text-[17px] leading-7 text-[var(--navy-900)]">
              Grok Bots and AI virtual employees for the repeat work in your business
            </li>
            <li className="rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] px-5 py-4 text-[17px] leading-7 text-[var(--navy-900)]">
              Front-desk and missed-call bots, so inquiries don&apos;t sit in voicemail
            </li>
            <li className="rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] px-5 py-4 text-[17px] leading-7 text-[var(--navy-900)]">
              Automations and everyday-life bots, set up around how you already work
            </li>
          </ul>

          <div className="mt-10">
            <a
              href={BOOK_HREF}
              data-cta="done-for-you-book-a-call"
              {...ctaTarget()}
              className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)] px-6 py-4 text-center text-lg font-semibold text-white transition hover:opacity-90"
            >
              Book a call
            </a>
            {BOOKING_URL ? (
              <p className="mt-4 text-sm leading-relaxed text-[var(--slate-500)]">
                This opens a calendar so you can pick a time with me.
              </p>
            ) : (
              <p className="mt-4 text-sm leading-relaxed text-[var(--slate-500)]">
                A live booking calendar isn&apos;t connected on the site yet, so this takes you to a short form. I&apos;ll
                follow up and we&apos;ll pick a time. You can also email{" "}
                <a href="mailto:support@bippibot.com" className="font-semibold underline underline-offset-2">
                  support@bippibot.com
                </a>{" "}
                or call{" "}
                <a href="tel:+17754417200" className="font-semibold underline underline-offset-2">
                  (775) 441-7200
                </a>
                .
              </p>
            )}
          </div>

          <p className="mt-10 text-sm text-[var(--slate-500)]">
            <Link href="/bippi-brief" className="font-semibold text-[var(--blue-500)] underline underline-offset-2">
              Back to The Bippi Brief
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
