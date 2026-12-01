import BippiBriefSignupClient from "./BippiBriefSignupClient";

/**
 * Newsletter signup for The Bippi Brief.
 * When BEEHIIV_FORM_URL (or NEXT_PUBLIC_BEEHIIV_FORM_URL) is set, we show the beehiiv embed.
 * When it is unset, we show "Signup opens soon" and may store an email with consent.
 * That waitlist is not a subscription.
 */
export default function BippiBriefSignup({ variant }: { variant: "footer" | "page" | "article" }) {
  const formUrl = process.env.BEEHIIV_FORM_URL || process.env.NEXT_PUBLIC_BEEHIIV_FORM_URL || "";
  const mailingAddress = process.env.PUBLIC_MAILING_ADDRESS || process.env.MAILING_ADDRESS || "";
  return <BippiBriefSignupClient variant={variant} formUrl={formUrl} mailingAddress={mailingAddress} />;
}
