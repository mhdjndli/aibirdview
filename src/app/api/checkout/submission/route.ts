import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { prisma } from "@/lib/prisma";
import { stripe, FAST_TRACK_PRICE_CENTS } from "@/lib/stripe";
import { FAST_TRACK_HOURS } from "@/lib/approve-submission";
import { FEATURE_PLANS, LAUNCH_INTRO, featurePlan } from "@/lib/featured";
import { introPriceClosed } from "@/lib/launch-intro";
import { checkoutSource, recordCheckoutClick } from "@/lib/checkout-clicks";
import { SITE } from "@/lib/site";

// GET /api/checkout/submission?submission=<id>&fast=1&feature=<plan>&src=<source>[&offer=intro]
// One Stripe Checkout for whatever the submitter picked: a Launch (same-day
// review plus a week of Spotlight), the same-day review alone, Spotlight, or
// the review plus Spotlight. A GET that redirects, so it works from the
// submit form, the emails and /submit/thanks. Every checkout it opens is
// logged for /admin/checkouts. offer=intro asks for the one-time Launch price
// (LAUNCH_INTRO), which only the submissions it was emailed about get.
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const id = params.get("submission") ?? "";
  const thanks = `${SITE.url}/submit/thanks?id=${encodeURIComponent(id)}`;

  if (!stripe || !id) return NextResponse.redirect(`${SITE.url}/submit`, 303);

  const sub = await prisma.submission.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      status: true,
      paidAt: true,
      featuredPlacements: { where: { refundedAt: null }, select: { id: true } },
    },
  });
  if (!sub) return NextResponse.redirect(`${SITE.url}/submit`, 303);
  if (sub.status !== "PENDING") return NextResponse.redirect(thanks, 303);

  // Drop anything already paid for, so a reused link can't charge twice.
  // Only plans on sale now can be bought; old ones exist for past payments.
  const requested = featurePlan(params.get("feature"));
  const plan = sub.featuredPlacements.length === 0 && requested && FEATURE_PLANS.includes(requested) ? requested : null;
  // A Launch includes the same-day review, so it's for submissions that haven't paid for one.
  if (plan?.sameDay && sub.paidAt) return NextResponse.redirect(thanks, 303);
  const launch = plan?.sameDay === true;
  const intro = launch && params.get("offer") === LAUNCH_INTRO.id;
  // Past the last day, or a link for another submission: say so rather than charge the full price.
  const closed = intro ? await introPriceClosed(sub.id) : null;
  if (closed) return NextResponse.redirect(`${thanks}&offer=${closed}`, 303);
  const planCents = plan ? (intro ? LAUNCH_INTRO.cents : plan.cents) : 0;
  const fast = !sub.paidAt && (launch || params.get("fast") === "1");
  if (!fast && !plan) return NextResponse.redirect(thanks, 303);

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  if (launch && plan) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: planCents,
        product_data: {
          name: `Launch: ${sub.name}`,
          description: `Reviewed today and published on ${SITE.name} within ${FAST_TRACK_HOURS} hours, then ${plan.days} days of Spotlight: the homepage, the top of its category and next to similar tools, marked Sponsored. Full refund if we can't list it.`,
        },
      },
    });
  } else if (fast) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: FAST_TRACK_PRICE_CENTS,
        product_data: {
          name: `Same-day review: ${sub.name}`,
          description: `Reviewed today and published on ${SITE.name} within ${FAST_TRACK_HOURS} hours. Full refund if we can't list it.`,
        },
      },
    });
  }
  if (plan && !launch) {
    lineItems.push({
      quantity: 1,
      price_data: {
        currency: "usd",
        unit_amount: planCents,
        product_data: {
          name: `${plan.label} for ${plan.days} days: ${sub.name}`,
          description: `On the ${SITE.name} homepage, at the top of its category and next to similar tools for ${plan.days} days, marked Sponsored, starting the day your tool goes live. Full refund if we can't list it.`,
        },
      },
    });
  }

  const metadata = {
    submissionId: sub.id,
    fastTrack: fast ? "1" : "0",
    // What the same-day review cost on its own; inside a Launch it's part of the package.
    fastTrackCents: fast && !launch ? String(FAST_TRACK_PRICE_CENTS) : "0",
    featurePlan: plan?.id ?? "",
    // What the placement cost, for its record: less than the plan's price at the intro price.
    featureCents: plan ? String(planCents) : "",
    offer: intro ? LAUNCH_INTRO.id : "",
  };
  const done = new URLSearchParams({ paid: "1", ...(fast && { fast: "1" }), ...(plan && { feature: plan.id }) });
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    customer_email: sub.email,
    client_reference_id: sub.id,
    metadata,
    payment_intent_data: { metadata },
    success_url: `${thanks}&${done}`,
    cancel_url: thanks,
  });

  if (fast) await prisma.submission.update({ where: { id: sub.id }, data: { stripeSessionId: session.id } });
  await recordCheckoutClick({
    email: sub.email,
    toolName: sub.name,
    submissionId: sub.id,
    fastTrack: fast,
    featurePlan: plan?.id ?? null,
    amountCents: lineItems.reduce((sum, item) => sum + (item.price_data?.unit_amount ?? 0), 0),
    source: checkoutSource(params.get("src")),
    stripeSessionId: session.id,
  });
  return NextResponse.redirect(session.url ?? thanks, 303);
}
