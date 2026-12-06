import { stripe } from "@/lib/stripe";
import { GUIDE_SPOT, SPONSORED_REVIEW, SPOTLIGHT } from "@/lib/featured";
import { recordCheckoutClick, type CheckoutSource } from "@/lib/checkout-clicks";
import { SITE } from "@/lib/site";

// Checkouts for a tool that's already listed: a month of Spotlight, a
// sponsored review, or a spot in a best-of guide's Sponsored picks. The
// Stripe webhook does the rest when payment completes.

export type ToolProduct = "spotlight" | "review" | "guide";

export function toolProduct(value: string | null | undefined): ToolProduct | null {
  return value === "spotlight" || value === "review" || value === "guide" ? value : null;
}

export function toolProductPrice(product: ToolProduct) {
  return product === "review" ? SPONSORED_REVIEW.cents : product === "guide" ? GUIDE_SPOT.cents : SPOTLIGHT.cents;
}

/**
 * A link that opens checkout for a listed tool, for emails and pages without
 * a session. A guide spot also names the guide, by its post slug.
 */
export function toolCheckoutLink(toolId: string, product: ToolProduct, source: CheckoutSource, guide?: string) {
  const link = `${SITE.url}/api/checkout/tool?tool=${encodeURIComponent(toolId)}&product=${product}&src=${source}`;
  return guide ? `${link}&guide=${encodeURIComponent(guide)}` : link;
}

/** Opens a Stripe Checkout and returns its URL, or null when payments are off. */
export async function openToolCheckout(args: {
  tool: { id: string; slug: string; name: string };
  product: ToolProduct;
  email: string;
  source: CheckoutSource | null;
  /** Where Stripe sends the buyer back to; `paid=<product>` is added on success. */
  back: string;
  /** For a guide spot: the guide, already checked to have room for this tool (see buyableGuide). */
  guide?: { slug: string; title: string };
}) {
  if (!stripe) return null;
  const { tool, product, email, guide } = args;
  if (product === "guide" && !guide) return null;
  const cents = toolProductPrice(product);
  const metadata = {
    toolId: tool.id,
    product,
    email,
    ...(product === "spotlight" && { featurePlan: SPOTLIGHT.id }),
    ...(guide && { guide: guide.slug }),
  };
  const productData =
    product === "guide" && guide
      ? {
          name: `Sponsored pick for ${GUIDE_SPOT.days} days: ${tool.name}`,
          description: `${tool.name} in the Sponsored picks of "${guide.title}" on ${SITE.url.replace(/^https?:\/\//, "")}/blog/${guide.slug}, with its logo, tagline and a link to its site, marked Sponsored. At most ${GUIDE_SPOT.perGuide} tools per guide.`,
        }
      : product === "review"
      ? {
          name: `Sponsored review: ${tool.name}`,
          description: `A full review of ${tool.name} written by the ${SITE.name} editors and published on the blog within ${SPONSORED_REVIEW.businessDays} business days, labeled sponsored. Linked from the tool's page.`,
        }
      : {
          name: `Spotlight for ${SPOTLIGHT.days} days: ${tool.name}`,
          description: `${tool.name} on the ${SITE.name} homepage, at the top of its category and as a "Sponsored alternative" on similar tools' pages for ${SPOTLIGHT.days} days, marked Sponsored.`,
        };
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ quantity: 1, price_data: { currency: "usd", unit_amount: cents, product_data: productData } }],
    customer_email: email,
    client_reference_id: tool.id,
    metadata,
    payment_intent_data: { metadata },
    success_url: `${args.back}${args.back.includes("?") ? "&" : "?"}paid=${product}`,
    cancel_url: args.back,
  });
  await recordCheckoutClick({
    email,
    toolName: tool.name,
    toolId: tool.id,
    fastTrack: false,
    featurePlan: product === "review" ? SPONSORED_REVIEW.id : product === "guide" ? GUIDE_SPOT.id : SPOTLIGHT.id,
    amountCents: cents,
    source: args.source,
    stripeSessionId: session.id,
  });
  return session.url;
}
