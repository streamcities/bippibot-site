import Link from "next/link";

/** Low-pressure pointer from a do-it-yourself tip to the AI Agency. */
export default function AgencyNote() {
  return (
    <aside className="rounded-2xl border border-[var(--line-200)] bg-[var(--tint-050)] p-6 sm:p-8">
      <h2 className="text-xl font-bold text-[var(--navy-900)]">Want BippiBot to build and run it?</h2>
      <p className="mt-3 text-[17px] leading-7 text-[var(--navy-900)]/80">
        These posts are for doing the job yourself. If you own a business and would rather hand it off, the AI Agency
        can take it from here. AI assistants do the drafts, a person checks the work, and nothing goes out until you
        approve it.
      </p>
      <p className="mt-4">
        <Link href="/ai-agency" className="text-sm font-semibold text-[var(--blue-500)] underline underline-offset-2">
          See the AI Agency
        </Link>
      </p>
    </aside>
  );
}
