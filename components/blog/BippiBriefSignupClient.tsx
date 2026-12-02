type Variant = "footer" | "page" | "article";

export default function BippiBriefSignupClient({
  variant,
  subscribeUrl,
  mailingAddress,
}: {
  variant: Variant;
  subscribeUrl: string;
  mailingAddress: string;
}) {
  const dark = variant === "footer";
  const heading =
    variant === "page" ? "Get The Bippi Brief" : variant === "article" ? "Get The Bippi Brief" : "The Bippi Brief";
  const intro =
    "A short email every other Tuesday for local business owners. We cover front desk and follow-up work, AI content and TikTok Shop videos, and other useful AI for small businesses.";

  return (
    <div className={variant === "footer" ? "" : "rounded-2xl border border-[var(--line-200)] bg-white p-6 sm:p-8"}>
      <h2 className={`text-xl font-bold sm:text-2xl ${dark ? "text-white" : "text-[var(--navy-900)]"}`}>{heading}</h2>
      <p className={`mt-2 text-sm leading-relaxed ${dark ? "text-[var(--lavender-300)]/80" : "text-[var(--slate-500)]"}`}>
        {intro}
      </p>
      <a
        href={subscribeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-4 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[var(--blue-500)] to-[var(--teal-500)] px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 ${
          dark ? "" : "w-full py-3.5 text-base"
        }`}
      >
        Subscribe
      </a>
      <p className={`mt-3 text-xs leading-relaxed ${dark ? "text-[var(--lavender-300)]/70" : "text-[var(--slate-500)]"}`}>
        The Bippi Brief is a free email from BippiBot, planned for every other Tuesday. You can unsubscribe in any issue.
        We do not sell your email. StreamCities, LLC, {mailingAddress}.{" "}
        <a href="/privacy-policy" className="font-semibold underline underline-offset-2">
          Privacy policy
        </a>
        .
      </p>
    </div>
  );
}
