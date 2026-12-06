import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { FAST_TRACK_HOURS, FREE_REVIEW_DAYS } from "@/lib/approve-submission";
import { LAUNCH_INTRO, featurePlan } from "@/lib/featured";
import { submissionOffer } from "@/lib/offers";
import { formatPrice } from "@/lib/stripe";

export const metadata = {
  title: "Submission status | AI BirdView",
  robots: { index: false, follow: false },
};

// Where Stripe Checkout returns to (paid=1 on success, plus fast=1 and/or
// feature=<plan> for what was bought), and where checkout links land when the
// submission was already handled, or when the one-time Launch price can't be
// used (offer=ended or offer=unavailable).
export default async function SubmitThanksPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string; paid?: string; fast?: string; feature?: string; offer?: string }>;
}) {
  const { id, paid, fast, feature, offer: introOffer } = await searchParams;
  const sub = id
    ? await prisma.submission.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          status: true,
          paidAt: true,
          tool: { select: { slug: true } },
          featuredPlacements: { where: { refundedAt: null }, select: { plan: true } },
        },
      })
    : null;

  // The webhook can land a moment after Stripe redirects here, so trust the
  // return URL for what was just paid.
  const justPaid = paid === "1";
  const fastPaid = Boolean(sub?.paidAt) || (justPaid && fast === "1");
  const featured = featurePlan(sub?.featuredPlacements[0]?.plan ?? (justPaid ? feature : null));

  const launch = featured?.sameDay === true;
  let title = "Submission received.";
  let body = `Your tool is in the free queue. Free reviews usually take up to ${FREE_REVIEW_DAYS} days, and we list the tools that pass our editorial review.`;
  let offers = false;
  if (!sub) {
    title = "We couldn't find that submission.";
    body = "Check the link in your confirmation email, or submit your tool again.";
  } else if (sub.status === "APPROVED") {
    title = `${sub.name} is live.`;
    body = "Your listing has been published.";
  } else if (sub.status === "REJECTED") {
    title = "This submission was reviewed.";
    body = "We weren't able to list it. Check your email for details.";
  } else {
    if (launch) {
      title = "Payment received. Your Launch is on.";
      body = `We'll review ${sub.name} today and publish it within ${FAST_TRACK_HOURS} hours.`;
    } else if (fastPaid) {
      title = "Payment received. You're on the same-day track.";
      body = `We'll review ${sub.name} today and publish it within ${FAST_TRACK_HOURS} hours.`;
    } else if (featured) {
      title = "Payment received.";
    }
    if (featured) {
      body += ` Once it's live, it spends ${featured.days} days in Spotlight: on our homepage, at the top of its category and next to similar tools.`;
    }
    if (fastPaid || featured) body += " A receipt and a confirmation are on their way to your inbox.";
    offers = !fastPaid && !featured;
  }

  const offer = offers && sub ? submissionOffer(sub.id, "thanks") : null;
  const introPrice = formatPrice(LAUNCH_INTRO.cents);
  const introNote = !offer
    ? null
    : introOffer === "ended"
      ? `The ${introPrice} Launch price ended on ${LAUNCH_INTRO.lastDay}. You can still launch at the regular price below.`
      : introOffer === "unavailable"
        ? `The ${introPrice} Launch price is only for the tools we emailed about it. You can still launch at the regular price below.`
        : null;

  return (
    <section className="mx-auto max-w-2xl px-5 py-20 text-center lg:px-8">
      <h1 className="text-balance text-[34px] font-semibold tracking-[-0.028em] text-ink-900 md:text-[44px]">{title}</h1>
      <p className="mx-auto mt-4 max-w-lg text-[16px] leading-relaxed text-ink-600">{body}</p>
      {introNote && (
        <p className="mx-auto mt-6 max-w-lg rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-[14px] text-ink-700">
          {introNote}
        </p>
      )}
      {offer && (
        <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-ink-200 bg-ink-0 p-5 text-left">
          <p className="text-[15px] font-semibold text-ink-900">Launching soon? Go live today.</p>
          <p className="mt-1 text-[13.5px] leading-relaxed text-ink-600">
            Launch {sub?.name}: reviewed today and published within {offer.fastHours} hours, then{" "}
            {offer.launchDays}{" "}days in Spotlight on our homepage, the top of its category and next to
            similar tools. Full refund if we can&apos;t list it.
          </p>
          <a
            href={offer.launchUrl}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-5 py-2.5 text-[14px] font-medium text-ink-0 hover:bg-ink-800"
          >
            Launch it for {offer.launchPrice} →
          </a>
          <p className="mt-3 text-[12.5px] text-ink-500">
            Only need it listed sooner?{" "}
            <a href={offer.fastUrl} className="font-medium text-kiwi-700 hover:underline">
              Same-day review for {offer.fastPrice}
            </a>
          </p>
        </div>
      )}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[14px]">
        {sub?.tool && (
          <Link href={`/tools/${sub.tool.slug}`} className="text-kiwi-700 hover:underline">
            View your listing
          </Link>
        )}
        <Link href="/tools" className="text-ink-600 hover:text-ink-900">
          Browse the directory
        </Link>
      </div>
    </section>
  );
}
