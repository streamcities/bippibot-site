import {
  BIPPI_BRIEF_MAILING_ADDRESS,
  BIPPI_BRIEF_SUBSCRIBE_URL,
} from "@/components/blog/BippiBriefSignup";

/** Newsletter box for AI for Regular People. Links to The Bippi Brief on beehiiv. */
export default function SignupBox() {
  const subscribeUrl =
    process.env.BEEHIIV_FORM_URL || process.env.NEXT_PUBLIC_BEEHIIV_FORM_URL || BIPPI_BRIEF_SUBSCRIBE_URL;
  const mailingAddress = process.env.PUBLIC_MAILING_ADDRESS || process.env.MAILING_ADDRESS || BIPPI_BRIEF_MAILING_ADDRESS;

  return (
    <aside className="rounded-2xl border border-[var(--line-200)] bg-white p-6 sm:p-8" aria-label="The Bippi Brief signup">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--teal-500)]">The Bippi Brief</p>
      <h2 className="mt-2 text-xl font-bold text-[var(--navy-900)] sm:text-2xl">
        Plain English AI for people who aren&apos;t tech people.
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--slate-500)]">
        Practical notes on using an AI assistant at a small business or at home. It is a free email from BippiBot.
      </p>
      <a
        href={subscribeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)] px-5 py-3.5 text-base font-semibold text-white transition hover:opacity-90"
      >
        Subscribe to The Bippi Brief
      </a>
      <p className="mt-3 text-xs leading-relaxed text-[var(--slate-500)]">
        The Bippi Brief is planned for every other Tuesday. You can unsubscribe in any issue. We do not sell your email.
        StreamCities, LLC, {mailingAddress}.{" "}
        <a href="/privacy-policy" className="font-semibold underline underline-offset-2">
          Privacy policy
        </a>
        .
      </p>
    </aside>
  );
}
