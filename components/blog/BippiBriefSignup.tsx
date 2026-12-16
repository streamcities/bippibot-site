import BippiBriefSignupClient from "./BippiBriefSignupClient";

/** Official beehiiv publication and subscribe page for The Bippi Brief. */
export const BIPPI_BRIEF_PUBLICATION_URL = "https://the-bippi-brief.beehiiv.com";
export const BIPPI_BRIEF_SUBSCRIBE_URL = "https://the-bippi-brief.beehiiv.com/subscribe";
export const BIPPI_BRIEF_MAILING_ADDRESS = "1544 Periwinkle Way, Sanibel, FL 33957";

/**
 * Newsletter signup for The Bippi Brief.
 * Defaults to the beehiiv subscribe page. BEEHIIV_FORM_URL (or NEXT_PUBLIC_BEEHIIV_FORM_URL)
 * can override the link if a different embed or form URL is needed later.
 */
export default function BippiBriefSignup({ variant }: { variant: "footer" | "page" | "article" }) {
  const subscribeUrl = process.env.BEEHIIV_FORM_URL || process.env.NEXT_PUBLIC_BEEHIIV_FORM_URL || BIPPI_BRIEF_SUBSCRIBE_URL;
  const mailingAddress = process.env.PUBLIC_MAILING_ADDRESS || process.env.MAILING_ADDRESS || BIPPI_BRIEF_MAILING_ADDRESS;
  return <BippiBriefSignupClient variant={variant} subscribeUrl={subscribeUrl} mailingAddress={mailingAddress} />;
}
