import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

// Paid placements ("Spotlight"): the homepage "Featured this week" grid, the
// top of the tool's category page, and a "Sponsored alternative" card on the
// other tool pages in its category, all labeled Sponsored. Payments go through
// Stripe, so they're offered only when Stripe is configured.
export type FeaturePlan = {
  id: string;
  label: string;
  days: number;
  cents: number;
  /** Bought with a submission, it also buys the same-day review. */
  sameDay: boolean;
};

/** For new submissions: listed within FAST_TRACK_HOURS, then a week of Spotlight. */
export const LAUNCH: FeaturePlan = { id: "launch", label: "Launch", days: 7, cents: 2900, sameDay: true };
/**
 * Launch at a lower price, offered once by email in December 2026
 * (scripts/send-launch-offers.ts) to people whose free review was still a
 * week or more away. Only the submissions it was sent for get the price
 * (see src/lib/launch-intro.ts).
 */
export const LAUNCH_INTRO = {
  id: "intro",
  cents: 1900,
  /** The last day, as the email states it. */
  lastDay: "December 20",
  /** The end of December 20 in every time zone. */
  endsAt: new Date("2026-12-21T12:00:00Z"),
} as const;

/** For listed tools: a month of Spotlight. */
export const SPOTLIGHT: FeaturePlan = { id: "spotlight", label: "Spotlight", days: 30, cents: 4900, sameDay: false };

export const FEATURE_PLANS: FeaturePlan[] = [LAUNCH, SPOTLIGHT];

// Weekly plans sold until December 2026. Not offered any more; kept so a
// checkout opened before the change, and past payments, still resolve.
const LEGACY_PLANS: FeaturePlan[] = [
  { id: "1w", label: "1 week", days: 7, cents: 1900, sameDay: false },
  { id: "2w", label: "2 weeks", days: 14, cents: 2900, sameDay: false },
  { id: "3w", label: "3 weeks", days: 21, cents: 3900, sameDay: false },
  { id: "1m", label: "Full month", days: 30, cents: 4900, sameDay: false },
];

export function featurePlan(id: string | null | undefined): FeaturePlan | null {
  return [...FEATURE_PLANS, ...LEGACY_PLANS].find((p) => p.id === id) ?? null;
}

/** A review written by the editors, published on the blog and labeled sponsored. */
export const SPONSORED_REVIEW = { id: "review", label: "Sponsored review", cents: 14900, businessDays: 10 } as const;

/** A spot in the labeled "Sponsored picks" box of one best-of guide (see GuideSpot). */
export const GUIDE_SPOT = { id: "guide", label: "Guide spot", cents: 4900, days: 365, perGuide: 3 } as const;

export function featuringEnabled() {
  return Boolean(stripe);
}

/** Cards in the homepage "Featured this week" grid. */
export const FEATURED_SLOTS = 6;

/** Always in the grid, regardless of the weekly draw or sponsored slots. */
export const PINNED_FEATURED_SLUGS = ["exeedin"];

/**
 * The weekly draw skips household names so featuring shows what it does for
 * a smaller tool: anything trending, or with this many reviews or more, is out.
 */
export const BIG_NAME_REVIEWS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;
const WEEK_MS = 7 * DAY_MS;

/** Weeks since Monday 5 Jan 1970 UTC; the weekly picks rotate when it ticks over. */
export function weekNumber(now = new Date()) {
  return Math.floor((now.getTime() - 4 * DAY_MS) / WEEK_MS);
}

/** The Monday (UTC) that the current featured week started on. */
export function weekStart(now = new Date()) {
  return new Date(4 * DAY_MS + weekNumber(now) * WEEK_MS);
}

/** FNV-1a: a cheap, stable 32-bit hash so the draw is the same on every server all week. */
function hash32(s: string) {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h;
}

/**
 * Orders keys pseudo-randomly for the given week. Every key gets a fresh
 * position each week, so the first N are that week's random picks.
 */
export function weeklyShuffle<T extends string>(keys: T[], week = weekNumber()): T[] {
  return keys
    .map((k) => ({ k, h: hash32(`${week}:${k}`) }))
    .sort((a, b) => a.h - b.h || (a.k < b.k ? -1 : 1))
    .map((x) => x.k);
}

/**
 * Starts placements on a tool: each one runs after whatever the tool already
 * has booked, so buying again extends the slot instead of overlapping it.
 */
async function schedule(toolId: string, placements: { id: string; days: number }[]) {
  if (placements.length === 0) return null;
  const tool = await prisma.tool.findUnique({ where: { id: toolId }, select: { featuredUntil: true } });
  const now = new Date();
  let cursor = tool?.featuredUntil && tool.featuredUntil > now ? tool.featuredUntil : now;
  for (const p of placements) {
    const startsAt = cursor;
    const endsAt = new Date(startsAt.getTime() + p.days * DAY_MS);
    await prisma.featuredPlacement.update({ where: { id: p.id }, data: { toolId, startsAt, endsAt } });
    cursor = endsAt;
  }
  await prisma.tool.update({ where: { id: toolId }, data: { featuredUntil: cursor } });
  return cursor;
}

/** Starts a placement bought for a listed tool. Returns when the tool's featured run now ends. */
export async function startPlacement(placementId: string, toolId: string, days: number) {
  return schedule(toolId, [{ id: placementId, days }]);
}

/** Starts the placements a submitter paid for, once their tool is live. */
export async function startSubmissionPlacements(submissionId: string, toolId: string) {
  const waiting = await prisma.featuredPlacement.findMany({
    where: { submissionId, startsAt: null, refundedAt: null },
    select: { id: true, days: true },
    orderBy: { paidAt: "asc" },
  });
  return schedule(toolId, waiting);
}

/**
 * Refunds every payment on a submission we couldn't list: the same-day review
 * and any featured placement waiting for the tool. Returns true if anything was refunded.
 */
export async function refundSubmissionPayments(submissionId: string) {
  if (!stripe) return false;
  const sub = await prisma.submission.findUnique({
    where: { id: submissionId },
    select: { paidAt: true, refundedAt: true, stripePaymentIntentId: true },
  });
  const placements = await prisma.featuredPlacement.findMany({
    where: { submissionId, startsAt: null, refundedAt: null },
    select: { id: true, stripePaymentIntentId: true },
  });

  // One checkout can cover both, so refund each payment intent once.
  const intents = new Set<string>();
  if (sub?.paidAt && !sub.refundedAt && sub.stripePaymentIntentId) intents.add(sub.stripePaymentIntentId);
  for (const p of placements) if (p.stripePaymentIntentId) intents.add(p.stripePaymentIntentId);
  if (intents.size === 0) return false;

  for (const pi of intents) await stripe.refunds.create({ payment_intent: pi });
  const now = new Date();
  if (sub?.paidAt && !sub.refundedAt) {
    await prisma.submission.update({ where: { id: submissionId }, data: { refundedAt: now } });
  }
  await prisma.featuredPlacement.updateMany({
    where: { id: { in: placements.map((p) => p.id) } },
    data: { refundedAt: now },
  });
  return true;
}

export function formatDay(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}
