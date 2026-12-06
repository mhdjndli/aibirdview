import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { GUIDE_SPOT, LAUNCH, SPONSORED_REVIEW, SPOTLIGHT, featurePlan } from "@/lib/featured";
import { CHECKOUT_SOURCES, checkoutSource } from "@/lib/checkout-clicks";
import { formatPrice } from "@/lib/stripe";
import { endGuideSpot, markGuideSpotRefunded, markReviewPublished, markReviewRefunded } from "./actions";

export const metadata = { title: "Checkouts | Admin" };
export const dynamic = "force-dynamic";

const DAY_MS = 24 * 60 * 60 * 1000;

async function loadCheckouts() {
  const since7 = new Date(Date.now() - 7 * DAY_MS);
  const since30 = new Date(Date.now() - 30 * DAY_MS);
  const [clicks, submissions30, reviewOrders] = await Promise.all([
    prisma.checkoutClick.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        submission: { select: { id: true, status: true } },
        tool: { select: { slug: true } },
      },
    }),
    prisma.submission.count({ where: { createdAt: { gte: since30 } } }),
    prisma.reviewOrder.findMany({
      orderBy: { paidAt: "desc" },
      include: { tool: { select: { name: true, slug: true } } },
    }),
  ]);
  return {
    clicks,
    reviewOrders,
    submissions30,
    clicks7: clicks.filter((c) => c.createdAt >= since7).length,
    submitters30: new Set(clicks.filter((c) => c.submissionId && c.createdAt >= since30).map((c) => c.submissionId)).size,
  };
}

/** Guide spots, read on their own so a problem with them can't hide the rest of the page. */
async function loadGuideSpots() {
  try {
    const spots = await prisma.guideSpot.findMany({
      orderBy: { createdAt: "desc" },
      include: { tool: { select: { name: true, slug: true } } },
    });
    const posts = await prisma.blogPost.findMany({
      where: { slug: { in: [...new Set(spots.map((s) => s.postSlug))] } },
      select: { slug: true, title: true },
    });
    const titles = new Map(posts.map((p) => [p.slug, p.title]));
    return spots.map((s) => ({ ...s, postTitle: titles.get(s.postSlug) ?? s.postSlug }));
  } catch (err) {
    console.error("[checkout] Failed to load guide spots", (err as Error).message);
    return null;
  }
}

const SPOT_NOTICES: Record<string, { ok: boolean; text: string }> = {
  ended: { ok: true, text: "Spot ended. It leaves the guide's Sponsored picks within a minute." },
  refunded: { ok: true, text: "Marked refunded. The spot no longer shows or counts toward the guide's limit." },
  gone: { ok: false, text: "That spot already ended, was refunded, or no longer exists." },
};

const REVIEW_NOTICES: Record<string, { ok: boolean; text: string }> = {
  published: { ok: true, text: "Review linked. The post now says it's sponsored, the tool page lists it, and the buyer was emailed the link." },
  refunded: { ok: true, text: "Marked refunded. The post no longer carries the sponsored notice." },
  missing: { ok: false, text: "Enter the blog post's slug or URL." },
  nopost: { ok: false, text: "No blog post has that slug. Check it in Blog posts." },
  draft: { ok: false, text: "That post isn't published yet. Publish it first, then link it here." },
  gone: { ok: false, text: "That order was refunded or no longer exists." },
};

export default async function CheckoutsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { review, spot } = await searchParams;
  const reviewNotice = typeof review === "string" ? REVIEW_NOTICES[review] : undefined;
  const spotNotice = typeof spot === "string" ? SPOT_NOTICES[spot] : undefined;
  const [data, guideSpots] = await Promise.all([
    loadCheckouts().catch((err: Error) => {
      console.error("[checkout] Failed to load clicks", err.message);
      return null;
    }),
    loadGuideSpots(),
  ]);
  if (!data) {
    return (
      <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 p-12 text-center">
        <p className="text-[15px] font-medium text-ink-800">Checkout tracking isn&apos;t set up yet.</p>
        <p className="mt-1 text-[13.5px] text-ink-500">
          The CheckoutClick table is missing. Run the pending Prisma migration on the database.
        </p>
      </div>
    );
  }
  const { clicks, submissions30, clicks7, submitters30, reviewOrders } = data;

  const paid = clicks.filter((c) => c.paidAt);
  const revenue = paid.reduce((sum, c) => sum + c.amountCents, 0);
  const people = new Set(clicks.map((c) => c.email));
  const payers = new Set(paid.map((c) => c.email));

  // One row per person and listing, newest activity first (clicks are sorted).
  const rows = new Map<string, Row>();
  for (const c of clicks) {
    const key = `${c.email}|${c.submissionId ?? c.toolId ?? c.toolName}`;
    const row = rows.get(key) ?? {
      email: c.email,
      toolName: c.toolName,
      href: c.submission
        ? `/admin/submissions/${c.submission.id}`
        : c.tool
          ? `/admin/tools/${c.tool.slug}/edit`
          : null,
      status: c.submission?.status.toLowerCase() ?? (c.tool ? "listed" : null),
      lastAt: c.createdAt,
      clicks: 0,
      products: new Set<string>(),
      sources: new Set<string>(),
      paidCents: 0,
    };
    row.clicks++;
    for (const p of products(c)) row.products.add(p);
    row.sources.add(sourceLabel(c.source));
    if (c.paidAt) row.paidCents += c.amountCents;
    rows.set(key, row);
  }

  const productStats = PRODUCTS.map((label) => tally(label, clicks.filter((c) => products(c).includes(label))));
  const legacy = clicks.filter((c) => products(c).some((p) => p.startsWith("Featured · ")));
  if (legacy.length) productStats.push(tally("Old weekly featured plans", legacy));

  const sourceStats = [
    ...Object.entries(CHECKOUT_SOURCES).map(([key, label]) => tally(label, clicks.filter((c) => c.source === key))),
    tally("Older email links", clicks.filter((c) => !checkoutSource(c.source))),
  ];

  return (
    <div className="space-y-8">
      <header>
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">Checkouts</p>
        <h1 className="mt-1.5 text-[28px] font-semibold tracking-[-0.022em] text-ink-900">
          Who&apos;s trying to pay
        </h1>
        <p className="mt-1 max-w-2xl text-[13.5px] text-ink-500">
          Every time someone opens Stripe Checkout for a Launch, a same-day review, Spotlight, a
          sponsored review or a guide spot. A checkout that isn&apos;t paid was abandoned. Clicks before
          Nov 3, 2026 only show same-day review checkouts.
        </p>
      </header>

      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Checkout clicks" value={clicks.length.toLocaleString()} hint={`${clicks7} in the last 7 days`} />
        <Stat
          label="People who clicked"
          value={people.size.toLocaleString()}
          hint={`${submitters30} of ${submissions30} submitters in the last 30 days`}
        />
        <Stat
          label="Paid"
          value={payers.size.toLocaleString()}
          hint={people.size ? `${Math.round((payers.size / people.size) * 100)}% of people who clicked` : "No clicks yet"}
          accent={payers.size > 0}
        />
        <Stat label="Revenue" value={formatPrice(revenue)} hint={`${paid.length} paid checkout${paid.length === 1 ? "" : "s"}`} />
      </section>

      <ReviewOrders orders={reviewOrders} notice={reviewNotice} />

      <GuideSpots spots={guideSpots} notice={spotNotice} />

      {rows.size === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 p-12 text-center">
          <p className="text-[15px] font-medium text-ink-800">Nobody has opened a checkout yet.</p>
          <p className="mt-1 text-[13.5px] text-ink-500">Clicks show up here the moment someone opens one.</p>
        </div>
      ) : (
        <section>
          <h2 className="mb-3 text-[15px] font-semibold tracking-[-0.01em] text-ink-900">People</h2>
          <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-ink-0">
            <table className="w-full min-w-[760px] text-left text-[13.5px]">
              <thead className="bg-ink-50 text-[12px] uppercase tracking-wider text-ink-500">
                <tr>
                  <th className="px-4 py-3">Who</th>
                  <th className="px-4 py-3">Tool</th>
                  <th className="px-4 py-3">Looked at</th>
                  <th className="px-4 py-3">Clicked from</th>
                  <th className="px-4 py-3 text-right">Clicks</th>
                  <th className="px-4 py-3">Last click</th>
                  <th className="px-4 py-3">Result</th>
                </tr>
              </thead>
              <tbody>
                {[...rows.values()].map((r) => (
                  <tr key={`${r.email}|${r.toolName}|${r.href}`} className="border-t border-ink-100 align-top">
                    <td className="px-4 py-3 text-ink-800">{r.email}</td>
                    <td className="px-4 py-3">
                      {r.href ? (
                        <Link href={r.href} className="font-medium text-ink-900 hover:text-kiwi-700">
                          {r.toolName}
                        </Link>
                      ) : (
                        <span className="font-medium text-ink-900">{r.toolName}</span>
                      )}
                      {r.status && <div className="text-[12px] text-ink-500">{r.status}</div>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {[...r.products].map((p) => (
                          <span key={p} className="rounded-full bg-ink-100 px-2 py-0.5 text-[11px] font-medium text-ink-700">
                            {p}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[12.5px] text-ink-600">{[...r.sources].join(", ")}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-ink-800">{r.clicks}</td>
                    <td className="px-4 py-3 text-ink-500">
                      {r.lastAt.toLocaleString(undefined, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
                    </td>
                    <td className="px-4 py-3">
                      {r.paidCents > 0 ? (
                        <span className="rounded-full bg-kiwi-100 px-2 py-0.5 text-[11px] font-semibold text-kiwi-800">
                          Paid {formatPrice(r.paidCents)}
                        </span>
                      ) : (
                        <span className="rounded-full border border-ink-200 px-2 py-0.5 text-[11px] font-medium text-ink-500">
                          Didn&apos;t pay
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <Breakdown title="By product" stats={productStats} />
        <Breakdown title="By link clicked" stats={sourceStats} />
      </section>
    </div>
  );
}

type Click = Awaited<ReturnType<typeof prisma.checkoutClick.findMany>>[number];

type Row = {
  email: string;
  toolName: string;
  href: string | null;
  status: string | null;
  lastAt: Date;
  clicks: number;
  products: Set<string>;
  sources: Set<string>;
  paidCents: number;
};

type Tally = { label: string; clicks: number; paid: number };

function tally(label: string, clicks: Click[]): Tally {
  return { label, clicks: clicks.length, paid: clicks.filter((c) => c.paidAt).length };
}

const PRODUCTS = ["Launch", "Same-day review", "Spotlight", "Sponsored review", "Guide spot"];

function products(c: Click) {
  const list: string[] = [];
  if (c.featurePlan === LAUNCH.id) list.push("Launch");
  else if (c.fastTrack) list.push("Same-day review");
  if (c.featurePlan === SPOTLIGHT.id) list.push("Spotlight");
  else if (c.featurePlan === SPONSORED_REVIEW.id) list.push("Sponsored review");
  else if (c.featurePlan === GUIDE_SPOT.id) list.push("Guide spot");
  else if (c.featurePlan !== LAUNCH.id) {
    // Weekly featured plans sold before December 2026.
    const plan = featurePlan(c.featurePlan);
    if (plan) list.push(`Featured · ${plan.label}`);
  }
  return list;
}

type ReviewOrderRow = Awaited<ReturnType<typeof loadCheckouts>>["reviewOrders"][number];

/** n weekdays after `from`. */
function addBusinessDays(from: Date, n: number) {
  const d = new Date(from);
  while (n > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) n--;
  }
  return d;
}

function ReviewOrders({ orders, notice }: { orders: ReviewOrderRow[]; notice?: { ok: boolean; text: string } }) {
  const day = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const toWrite = orders.filter((o) => o.status === "PAID").length;
  return (
    <section id="reviews" className="scroll-mt-24">
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
        Sponsored reviews{toWrite > 0 && <span className="ml-2 rounded-full bg-kiwi-100 px-2 py-0.5 text-[11px] font-semibold text-kiwi-800">{toWrite} to write</span>}
      </h2>
      <p className="mt-1 mb-3 max-w-2xl text-[12.5px] text-ink-500">
        Paid {formatPrice(SPONSORED_REVIEW.cents)} reviews, due within {SPONSORED_REVIEW.businessDays}{" "}business days. Write
        the post in Blog posts, publish it, then link it here: the post gets a sponsored notice and
        rel=&quot;sponsored&quot; links, the tool page lists it, and the buyer is emailed the link.
      </p>
      {notice && (
        <p
          className={`mb-3 rounded-xl px-4 py-2.5 text-[13px] ${notice.ok ? "bg-kiwi-50 text-kiwi-800" : "bg-red-50 text-red-700"}`}
        >
          {notice.text}
        </p>
      )}
      {orders.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 px-5 py-4 text-[13px] text-ink-500">
          No sponsored reviews ordered yet. Owners can buy one from their listing&apos;s page in their account.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-ink-0">
          <table className="w-full min-w-[760px] text-left text-[13.5px]">
            <thead className="bg-ink-50 text-[12px] uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-4 py-3">Tool</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Paid</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Post</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-ink-100 align-top">
                  <td className="px-4 py-3">
                    <Link href={`/tools/${o.tool.slug}`} className="font-medium text-ink-900 hover:text-kiwi-700">
                      {o.tool.name}
                    </Link>
                    <div className="text-[12px] text-ink-500">
                      <Link href={`/admin/tools/${o.tool.slug}/edit`} className="hover:text-kiwi-700">
                        Edit listing
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink-800">
                    <a href={`mailto:${o.email}`} className="hover:text-kiwi-700">
                      {o.email}
                    </a>
                  </td>
                  <td className="px-4 py-3 text-ink-600">
                    {formatPrice(o.amountCents)}
                    <div className="text-[12px] text-ink-500">{day(o.paidAt)}</div>
                  </td>
                  <td className="px-4 py-3">
                    {o.status === "PAID" && (
                      <>
                        <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">To write</span>
                        <div className="mt-1 text-[12px] text-ink-500">
                          Due {day(addBusinessDays(o.paidAt, SPONSORED_REVIEW.businessDays))}
                        </div>
                      </>
                    )}
                    {o.status === "PUBLISHED" && (
                      <>
                        <span className="rounded-full bg-kiwi-100 px-2 py-0.5 text-[11px] font-semibold text-kiwi-800">Published</span>
                        {o.publishedAt && <div className="mt-1 text-[12px] text-ink-500">{day(o.publishedAt)}</div>}
                      </>
                    )}
                    {o.status === "REFUNDED" && (
                      <span className="rounded-full border border-ink-200 px-2 py-0.5 text-[11px] font-medium text-ink-500">Refunded</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {o.status !== "REFUNDED" && (
                      <form action={markReviewPublished.bind(null, o.id)} className="flex items-center gap-2">
                        <input
                          name="postSlug"
                          defaultValue={o.postSlug ?? ""}
                          placeholder={`${o.tool.slug}-review`}
                          aria-label="Blog post slug or URL"
                          className="w-48 rounded-lg border border-ink-200 px-2.5 py-1.5 text-[12.5px] focus:border-kiwi-400 focus:outline-none"
                        />
                        <button className="rounded-full bg-ink-900 px-3 py-1.5 text-[12px] font-medium text-ink-0 hover:bg-ink-700">
                          {o.status === "PUBLISHED" ? "Update" : "Mark published"}
                        </button>
                      </form>
                    )}
                    {o.postSlug && (
                      <Link href={`/blog/${o.postSlug}`} className="mt-1.5 inline-block text-[12px] text-kiwi-700 hover:underline">
                        /blog/{o.postSlug}
                      </Link>
                    )}
                    {o.status !== "REFUNDED" && (
                      <form action={markReviewRefunded.bind(null, o.id)} className="mt-1.5">
                        <button className="text-[11.5px] text-ink-400 hover:text-red-600">Mark refunded (after refunding in Stripe)</button>
                      </form>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

type GuideSpotRow = NonNullable<Awaited<ReturnType<typeof loadGuideSpots>>>[number];

function GuideSpots({ spots, notice }: { spots: GuideSpotRow[] | null; notice?: { ok: boolean; text: string } }) {
  const day = (d: Date) => d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const now = new Date();
  const live = spots?.filter((s) => !s.refundedAt && s.startsAt <= now && s.endsAt > now).length ?? 0;
  return (
    <section id="guide-spots" className="scroll-mt-24">
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">
        Guide spots{live > 0 && <span className="ml-2 rounded-full bg-kiwi-100 px-2 py-0.5 text-[11px] font-semibold text-kiwi-800">{live} live</span>}
      </h2>
      <p className="mt-1 mb-3 max-w-2xl text-[12.5px] text-ink-500">
        {`${formatPrice(GUIDE_SPOT.cents)} spots in a best-of guide's Sponsored picks, at most ${GUIDE_SPOT.perGuide} per guide, in the buyer's own category. They start when paid and show automatically; nothing to do unless a tool has to come out.`}
      </p>
      {notice && (
        <p className={`mb-3 rounded-xl px-4 py-2.5 text-[13px] ${notice.ok ? "bg-kiwi-50 text-kiwi-800" : "bg-red-50 text-red-700"}`}>
          {notice.text}
        </p>
      )}
      {spots === null ? (
        <p className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 px-5 py-4 text-[13px] text-ink-500">
          Guide spots aren&apos;t set up yet: the GuideSpot table is missing. Until the pending Prisma migration runs,
          guides show no Sponsored picks and none are for sale.
        </p>
      ) : spots.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 px-5 py-4 text-[13px] text-ink-500">
          No guide spots sold yet. Owners can buy one from their listing&apos;s page in their account.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-ink-0">
          <table className="w-full min-w-[760px] text-left text-[13.5px]">
            <thead className="bg-ink-50 text-[12px] uppercase tracking-wider text-ink-500">
              <tr>
                <th className="px-4 py-3">Tool</th>
                <th className="px-4 py-3">Guide</th>
                <th className="px-4 py-3">Buyer</th>
                <th className="px-4 py-3">Paid</th>
                <th className="px-4 py-3">Runs</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {spots.map((s) => {
                const state = s.refundedAt ? "Refunded" : s.endsAt <= now ? "Ended" : s.startsAt > now ? "Upcoming" : "Live";
                return (
                  <tr key={s.id} className="border-t border-ink-100 align-top">
                    <td className="px-4 py-3">
                      <Link href={`/tools/${s.tool.slug}`} className="font-medium text-ink-900 hover:text-kiwi-700">
                        {s.tool.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/blog/${s.postSlug}#sponsored-picks`} className="text-ink-800 hover:text-kiwi-700">
                        {s.postTitle}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-ink-800">
                      <a href={`mailto:${s.email}`} className="hover:text-kiwi-700">
                        {s.email}
                      </a>
                    </td>
                    <td className="px-4 py-3 text-ink-600">
                      {formatPrice(s.amountCents)}
                      <div className="text-[12px] text-ink-500">{day(s.createdAt)}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          state === "Live" ? "bg-kiwi-100 text-kiwi-800" : state === "Upcoming" ? "bg-amber-100 text-amber-800" : "border border-ink-200 text-ink-500"
                        }`}
                      >
                        {state}
                      </span>
                      <div className="mt-1 text-[12px] text-ink-500">
                        {day(s.startsAt)} to {day(s.endsAt)}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {!s.refundedAt && s.endsAt > now && (
                        <form action={endGuideSpot.bind(null, s.id)}>
                          <button className="text-[12px] font-medium text-ink-600 hover:text-red-600">End now</button>
                        </form>
                      )}
                      {!s.refundedAt && (
                        <form action={markGuideSpotRefunded.bind(null, s.id)} className="mt-1.5">
                          <button className="text-[11.5px] text-ink-400 hover:text-red-600">Mark refunded (after refunding in Stripe)</button>
                        </form>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

function sourceLabel(source: string | null) {
  const key = checkoutSource(source);
  return key ? CHECKOUT_SOURCES[key] : "Older email link";
}

function Stat({ label, value, hint, accent }: { label: string; value: string; hint?: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${accent ? "border-kiwi-300 bg-kiwi-50/40" : "border-ink-200 bg-ink-0"}`}>
      <p className="text-[12px] font-medium text-ink-500">{label}</p>
      <p className="mt-1 text-[28px] font-semibold tracking-[-0.022em] text-ink-900">{value}</p>
      {hint && <p className="mt-1 text-[11.5px] text-ink-400">{hint}</p>}
    </div>
  );
}

function Breakdown({ title, stats }: { title: string; stats: Tally[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-200 bg-ink-0">
      <table className="w-full text-left text-[13.5px]">
        <thead className="bg-ink-50 text-[12px] uppercase tracking-wider text-ink-500">
          <tr>
            <th className="px-4 py-3">{title}</th>
            <th className="px-4 py-3 text-right">Clicks</th>
            <th className="px-4 py-3 text-right">Paid</th>
          </tr>
        </thead>
        <tbody>
          {stats.map((s) => (
            <tr key={s.label} className="border-t border-ink-100">
              <td className="px-4 py-2.5 text-ink-800">{s.label}</td>
              <td className={`px-4 py-2.5 text-right tabular-nums ${s.clicks ? "text-ink-900" : "text-ink-300"}`}>{s.clicks}</td>
              <td className={`px-4 py-2.5 text-right tabular-nums ${s.paid ? "font-semibold text-kiwi-700" : "text-ink-300"}`}>{s.paid}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
