import Link from "next/link";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { currentMember } from "@/lib/owner-session";
import { OwnerEditForm } from "@/components/OwnerEditForm";
import { promoteTool, proposeEdit } from "../../actions";
import { SPONSORED_REVIEW, SPOTLIGHT, featurePlan, featuringEnabled, formatDay } from "@/lib/featured";
import { formatPrice } from "@/lib/stripe";
import { daysAgo, statsSince, toolNumbers } from "@/lib/stats";
import { badgeFor } from "@/lib/offers";

export const metadata = {
  title: "Edit your listing | AI BirdView",
  robots: { index: false, follow: false },
};

export default async function EditOwnedToolPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ saved?: string; claimed?: string; error?: string; featured?: string; paid?: string }>;
}) {
  const { slug } = await params;
  const { saved, claimed, error, featured, paid } = await searchParams;
  const email = await currentMember();
  if (!email) redirect(`/signin?next=/account/tools/${slug}`);

  const tool = await prisma.tool.findUnique({
    where: { slug },
    include: {
      features: { orderBy: { order: "asc" } },
      edits: { where: { status: { in: ["PENDING", "REJECTED"] } }, orderBy: { createdAt: "desc" }, take: 1 },
    },
  });
  if (!tool) redirect("/account");
  const owner = await prisma.toolOwner.findUnique({ where: { toolId_email: { toolId: tool.id, email } } });
  if (owner?.status !== "ACTIVE") redirect("/account");

  const latest = tool.edits[0];
  const [numbers, since, reviewOrder] = await Promise.all([
    toolNumbers([tool.slug]),
    statsSince(),
    prisma.reviewOrder.findFirst({
      where: { toolId: tool.id, status: { not: "REFUNDED" } },
      orderBy: { paidAt: "desc" },
      select: { status: true, postSlug: true },
    }),
  ]);
  const stats = numbers.get(tool.slug)!;
  const statsWindow =
    since && since > daysAgo(30) ? `since ${formatDay(since)}` : "in the last 30 days";
  return (
    <section className="mx-auto max-w-3xl px-5 py-16 lg:px-8">
      <Link href="/account" className="text-[13px] text-ink-500 hover:text-ink-800">← Your account</Link>
      <h1 className="mt-3 text-[32px] font-semibold tracking-[-0.028em] text-ink-900">Edit {tool.name}</h1>
      <p className="mt-2 text-[14.5px] leading-relaxed text-ink-600">
        Keep your listing accurate. The &ldquo;More context from AI BirdView&rdquo; section,
        category and rankings are written by our editors and aren&apos;t editable here.
      </p>

      {claimed && (
        <p className="mt-6 rounded-xl border border-kiwi-200 bg-kiwi-50 px-4 py-3 text-[14px] text-kiwi-800">
          You now manage this listing.
        </p>
      )}
      {saved && (
        <p className="mt-6 rounded-xl border border-kiwi-200 bg-kiwi-50 px-4 py-3 text-[14px] text-kiwi-800">
          Saved. Your changes are live on{" "}
          <Link href={`/tools/${tool.slug}`} className="font-medium underline">your listing</Link>.
        </p>
      )}
      {(paid === "spotlight" || featurePlan(featured)) && (
        <p className="mt-6 rounded-xl border border-kiwi-200 bg-kiwi-50 px-4 py-3 text-[14px] text-kiwi-800">
          Payment received. {tool.name} is in Spotlight for {SPOTLIGHT.days} days. It can take a minute to appear.
        </p>
      )}
      {paid === "review" && (
        <p className="mt-6 rounded-xl border border-kiwi-200 bg-kiwi-50 px-4 py-3 text-[14px] text-kiwi-800">
          Payment received. We&apos;ll write the review and email you the link within{" "}
          {SPONSORED_REVIEW.businessDays} business days.
        </p>
      )}
      {error && (
        <p className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[14px] text-rose-700">{error}</p>
      )}
      {!saved && latest?.status === "REJECTED" && latest.note && (
        <p className="mt-6 rounded-xl border border-ink-200 bg-ink-50 px-4 py-3 text-[14px] text-ink-700">
          An editor reverted your last edit: {latest.note}
        </p>
      )}

      {tool.published && (
        <div className="mt-8 grid grid-cols-2 gap-3">
          <div className="rounded-2xl border border-ink-200 bg-ink-0 p-5">
            <p className="text-[12.5px] text-ink-500">Page views {statsWindow}</p>
            <p className="mt-1 text-[28px] font-semibold tracking-[-0.02em] text-ink-900">{stats.views.toLocaleString()}</p>
          </div>
          <div className="rounded-2xl border border-ink-200 bg-ink-0 p-5">
            <p className="text-[12.5px] text-ink-500">Clicks to your site {statsWindow}</p>
            <p className="mt-1 text-[28px] font-semibold tracking-[-0.02em] text-ink-900">{stats.clicks.toLocaleString()}</p>
          </div>
        </div>
      )}

      {featuringEnabled() && tool.published && (
        <PromotePanel
          slug={tool.slug}
          name={tool.name}
          featuredUntil={tool.featuredUntil}
          review={reviewOrder}
        />
      )}

      {tool.published && <BadgePanel tool={tool} />}

      <div className="mt-8">
        <OwnerEditForm
          action={proposeEdit.bind(null, tool.slug)}
          initial={{
            name: tool.name,
            tagline: tool.tagline,
            description: tool.description,
            longDescription: tool.longDescription,
            url: tool.url,
            pricing: tool.pricing,
            priceFrom: tool.priceFrom ?? "",
            founded: tool.founded ?? "",
            features: tool.features.map((f) => f.text).join("\n"),
            logoMediaId: tool.logoMediaId,
            screenshot1MediaId: tool.screenshot1MediaId,
            screenshot2MediaId: tool.screenshot2MediaId,
            screenshot3MediaId: tool.screenshot3MediaId,
          }}
        />
      </div>
    </section>
  );
}

function PromotePanel({
  slug,
  name,
  featuredUntil,
  review,
}: {
  slug: string;
  name: string;
  featuredUntil: Date | null;
  review: { status: string; postSlug: string | null } | null;
}) {
  const active = featuredUntil && featuredUntil > new Date() ? featuredUntil : null;
  const action = promoteTool.bind(null, slug);
  return (
    <div id="promote" className="mt-8 scroll-mt-24 rounded-2xl border border-ink-200 bg-ink-0 p-5">
      <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-ink-900">Promote {name}</h2>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <form action={action} className="flex flex-col rounded-xl border border-ink-200 p-4">
          <input type="hidden" name="product" value="spotlight" />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[15px] font-semibold text-ink-900">Spotlight</p>
            <p className="text-[15px] font-semibold text-ink-900">
              {formatPrice(SPOTLIGHT.cents)} <span className="text-[12.5px] font-normal text-ink-500">/ {SPOTLIGHT.days} days</span>
            </p>
          </div>
          <p className="mt-1 flex-1 text-[13px] leading-relaxed text-ink-600">
            On our homepage, at the top of your category, and as the &ldquo;Sponsored alternative&rdquo; on
            similar tools&apos; pages, marked Sponsored.
            {active ? ` You're in Spotlight until ${formatDay(active)}; buying more adds ${SPOTLIGHT.days} days after that.` : ""}
          </p>
          <button className="mt-4 self-start rounded-full bg-ink-900 px-4 py-2 text-[13.5px] font-medium text-ink-0 hover:bg-ink-800">
            {active ? "Extend Spotlight →" : "Get Spotlight →"}
          </button>
        </form>
        <form action={action} className="flex flex-col rounded-xl border border-ink-200 p-4">
          <input type="hidden" name="product" value="review" />
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-[15px] font-semibold text-ink-900">Sponsored review</p>
            <p className="text-[15px] font-semibold text-ink-900">{formatPrice(SPONSORED_REVIEW.cents)}</p>
          </div>
          <p className="mt-1 flex-1 text-[13px] leading-relaxed text-ink-600">
            A full review written by our editors, published on our blog within {SPONSORED_REVIEW.businessDays} business
            days and linked from your listing. Labeled sponsored; it keeps the cons.
          </p>
          {review ? (
            <p className="mt-4 text-[13px] font-medium text-kiwi-700">
              {review.status === "PUBLISHED" && review.postSlug ? (
                <Link href={`/blog/${review.postSlug}`} className="hover:underline">Your review is live →</Link>
              ) : (
                "Ordered. We're writing it."
              )}
            </p>
          ) : (
            <button className="mt-4 self-start rounded-full border border-ink-200 px-4 py-2 text-[13.5px] font-medium text-ink-800 hover:bg-ink-50">
              Order a review →
            </button>
          )}
        </form>
      </div>
    </div>
  );
}

function BadgePanel({ tool }: { tool: { slug: string; name: string } }) {
  const badge = badgeFor(tool);
  return (
    <div className="mt-8 rounded-2xl border border-ink-200 bg-ink-0 p-5">
      <h2 className="text-[17px] font-semibold tracking-[-0.02em] text-ink-900">Add the badge to your site</h2>
      <p className="mt-1 text-[13.5px] leading-relaxed text-ink-600">
        Paste this into your site&apos;s footer. It links to your listing, so visitors can read the reviews.
      </p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/badge/${tool.slug}.svg`} alt="" width={200} height={54} className="mt-4" />
      <pre className="mt-4 overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-ink-200 bg-ink-50 p-3 font-mono text-[12px] leading-relaxed text-ink-700">
        {badge.html}
      </pre>
    </div>
  );
}
