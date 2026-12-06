import { FAST_TRACK_HOURS } from "@/lib/approve-submission";
import { FAST_TRACK_PRICE_CENTS, fastTrackEnabled, formatPrice } from "@/lib/stripe";
import { LAUNCH, SPONSORED_REVIEW, SPOTLIGHT } from "@/lib/featured";
import { toolCheckoutLink } from "@/lib/checkout";
import type { CheckoutSource } from "@/lib/checkout-clicks";
import type { PaidOffer } from "@/lib/emails/submission-emails";
import { SITE, absoluteUrl } from "@/lib/site";

// The links and prices the emails and pages offer, built in one place so
// they always match what checkout charges.

/** Launch, or the same-day review alone, for a submission still in the free queue. Null when payments are off. */
export function submissionOffer(submissionId: string, source: CheckoutSource): PaidOffer | null {
  return fastTrackEnabled() ? submissionOfferLinks(submissionId, source) : null;
}

/**
 * The same links without checking that payments are on here, for scripts
 * that run without the Stripe key but email links to the live site.
 */
export function submissionOfferLinks(submissionId: string, source: CheckoutSource): PaidOffer {
  const checkout = `${SITE.url}/api/checkout/submission?submission=${encodeURIComponent(submissionId)}`;
  return {
    launchUrl: `${checkout}&feature=${LAUNCH.id}&src=${source}`,
    launchPrice: formatPrice(LAUNCH.cents),
    launchDays: LAUNCH.days,
    fastUrl: `${checkout}&fast=1&src=${source}`,
    fastPrice: formatPrice(FAST_TRACK_PRICE_CENTS),
    fastHours: FAST_TRACK_HOURS,
  };
}

/** Spotlight and a sponsored review for a listed tool. Null when payments are off. */
export function toolOffer(toolId: string, source: CheckoutSource) {
  if (!fastTrackEnabled()) return null;
  return {
    spotlightUrl: toolCheckoutLink(toolId, "spotlight", source),
    spotlightPrice: formatPrice(SPOTLIGHT.cents),
    spotlightDays: SPOTLIGHT.days,
    reviewUrl: toolCheckoutLink(toolId, "review", source),
    reviewPrice: formatPrice(SPONSORED_REVIEW.cents),
  };
}

/** The "Listed on AI BirdView" badge for a tool: image URL and the HTML to paste. */
export function badgeFor(tool: { slug: string; name: string }) {
  const imageUrl = absoluteUrl(`/badge/${tool.slug}.svg`);
  const href = absoluteUrl(`/tools/${tool.slug}`);
  const alt = `${tool.name} on AI BirdView`.replace(/"/g, "&quot;");
  return {
    imageUrl,
    html: `<a href="${href}" target="_blank"><img src="${imageUrl}" alt="${alt}" width="200" height="54" /></a>`,
  };
}
