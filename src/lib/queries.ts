import { prisma } from "@/lib/prisma";
import type { Pricing } from "@prisma/client";
import { BIG_NAME_REVIEWS, FEATURED_SLOTS, PINNED_FEATURED_SLUGS, weekNumber, weekStart, weeklyShuffle } from "@/lib/featured";

export const PRICING_LABELS: Record<Pricing, string> = {
  FREE: "Free",
  FREEMIUM: "Freemium",
  FREE_TRIAL: "Free Trial",
  PAID: "Paid",
};

export const PRICING_FROM_LABEL: Record<string, Pricing> = {
  "Free": "FREE",
  "Freemium": "FREEMIUM",
  "Free Trial": "FREE_TRIAL",
  "Paid": "PAID",
};

// Categories ----------

export async function getCategories() {
  return prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    include: { _count: { select: { tools: { where: { published: true } } } } },
  });
}

export async function getCategoryBySlug(slug: string) {
  return prisma.category.findUnique({
    where: { slug },
    include: { _count: { select: { tools: { where: { published: true } } } } },
  });
}

// Tools ----------

const TOOL_INCLUDE = {
  category: true,
  features: { orderBy: { order: "asc" } },
  pros: { orderBy: { order: "asc" } },
  cons: { orderBy: { order: "asc" } },
  tags: true,
  alternatives: {
    where: { toTool: { published: true } },
    include: { toTool: { include: { category: true, reviews: { select: { stars: true } } } } },
  },
  reviews: { orderBy: { createdAt: "desc" as const } },
  logo: true,
  thumbnail: true,
  screenshot1: true,
  screenshot2: true,
  screenshot3: true,
} as const;

export async function getTools(opts?: {
  published?: boolean;
  categorySlug?: string;
  featured?: boolean;
  trending?: boolean;
}) {
  return prisma.tool.findMany({
    where: {
      published: opts?.published ?? true,
      ...(opts?.categorySlug && { category: { slug: opts.categorySlug } }),
      ...(opts?.featured && { OR: [{ featured: true }, { featuredUntil: { gt: new Date() } }] }),
      ...(opts?.trending && { trending: true }),
    },
    include: TOOL_INCLUDE,
    orderBy: [{ trending: "desc" }, { rating: "desc" }, { createdAt: "desc" }],
  });
}

const TOOL_CARD_SELECT = {
  slug: true,
  name: true,
  tagline: true,
  description: true,
  pricing: true,
  priceFrom: true,
  rating: true,
  ratingCount: true,
  founded: true,
  featured: true,
  featuredUntil: true,
  trending: true,
  verified: true,
  swatchFrom: true,
  swatchTo: true,
  logoMediaId: true,
  category: { select: { slug: true, name: true, glyph: true } },
  tags: { select: { tag: true } },
  reviews: { select: { stars: true } },
} as const;

/** Every published tool with just what a card and the /tools filters need. */
export async function getToolCards() {
  return prisma.tool.findMany({
    where: { published: true },
    select: TOOL_CARD_SELECT,
    orderBy: [{ trending: "desc" }, { rating: "desc" }, { createdAt: "desc" }],
  });
}

export type ToolCardRow = Awaited<ReturnType<typeof getToolCards>>[number];

/**
 * Same-category tools that fill a tool page's alternatives when editors picked
 * fewer than three, so no tool page ends without somewhere to go next.
 */
export async function getCategoryPeers(categoryId: string, excludeSlugs: string[], take: number) {
  return prisma.tool.findMany({
    where: { published: true, categoryId, slug: { notIn: excludeSlugs } },
    select: TOOL_CARD_SELECT,
    orderBy: [{ trending: "desc" }, { ratingCount: "desc" }, { createdAt: "asc" }],
    take,
  });
}

/**
 * Tools with a paid Spotlight running in a category. Each of its tool pages
 * shows one as a "Sponsored alternative", and the category page lists them first.
 */
export async function getSponsoredInCategory(categoryId: string, excludeSlug?: string) {
  return prisma.tool.findMany({
    where: {
      published: true,
      categoryId,
      featuredUntil: { gt: new Date() },
      ...(excludeSlug && { slug: { not: excludeSlug } }),
    },
    select: TOOL_CARD_SELECT,
    orderBy: { featuredUntil: "asc" },
  });
}

/**
 * Blog posts for a tool page: posts about the tool (its own "<tool>-review"
 * first, then guides that link to the tool page), and its category's
 * best-of guides (see CATEGORY_SEO) that don't already appear.
 */
export async function getPostsForTool(tool: { id: string; slug: string }, categoryGuides: string[], take = 4) {
  const toolSlug = tool.slug;
  // A sponsored review the maker paid for (see ReviewOrder) is always listed, first and labeled.
  const orders = await prisma.reviewOrder.findMany({
    where: { toolId: tool.id, status: "PUBLISHED", postSlug: { not: null } },
    select: { postSlug: true },
  });
  const sponsored = new Set(orders.map((o) => o.postSlug).filter((s): s is string => Boolean(s)));
  const posts = await prisma.blogPost.findMany({
    where: {
      published: true,
      publishedAt: { lte: new Date() },
      OR: [
        { slug: `${toolSlug}-review` },
        { contentHtml: { contains: `/tools/${toolSlug}"` } },
        ...(categoryGuides.length ? [{ slug: { in: categoryGuides } }] : []),
        ...(sponsored.size ? [{ slug: { in: [...sponsored] } }] : []),
      ],
    },
    select: { slug: true, title: true, excerpt: true, contentHtml: true },
    orderBy: { publishedAt: "desc" },
  });
  const mentions = (p: (typeof posts)[number]) =>
    p.slug === `${toolSlug}-review` || p.contentHtml.includes(`/tools/${toolSlug}"`);
  const slim = ({ slug, title, excerpt }: (typeof posts)[number]) => ({ slug, title, excerpt, sponsored: sponsored.has(slug) });
  const paid = posts.filter((p) => sponsored.has(p.slug));
  const review = posts.find((p) => p.slug === `${toolSlug}-review` && !sponsored.has(p.slug));
  const about = [
    ...paid,
    ...(review ? [review] : []),
    ...posts.filter((p) => p !== review && !sponsored.has(p.slug) && mentions(p)),
  ].slice(0, Math.max(take, paid.length));
  const guides = categoryGuides
    .map((g) => posts.find((p) => p.slug === g && !about.includes(p)))
    .filter((p): p is NonNullable<typeof p> => Boolean(p))
    .slice(0, Math.max(0, take - about.length) || 2);
  return { about: about.map(slim), guides: guides.map(slim) };
}

/**
 * The homepage "Featured this week" grid, FEATURED_SLOTS cards wide:
 *   1. every tool with a paid slot running (marked Sponsored), then
 *   2. the pinned tools (see PINNED_FEATURED_SLUGS), then
 *   3. a random draw of smaller tools filling what's left.
 * The draw is seeded by the week, so it changes every Monday (UTC) and is
 * identical for every visitor in between. A new sponsor takes the place of
 * one random pick; the pinned tools stay. If sponsors alone fill the grid it
 * grows past FEATURED_SLOTS rather than drop a paying tool.
 */
export async function getFeaturedTools(slots = FEATURED_SLOTS) {
  const now = new Date();
  const [sponsored, pinned] = await Promise.all([
    prisma.tool.findMany({
      where: { published: true, featuredUntil: { gt: now } },
      include: TOOL_INCLUDE,
      orderBy: { featuredUntil: "asc" },
    }),
    prisma.tool.findMany({
      where: { published: true, slug: { in: PINNED_FEATURED_SLUGS } },
      include: TOOL_INCLUDE,
    }),
  ]);
  const sponsoredSlugs = new Set(sponsored.map((t) => t.slug));
  const pins = PINNED_FEATURED_SLUGS
    .map((slug) => pinned.find((t) => t.slug === slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t) && !sponsoredSlugs.has(t!.slug));

  const open = Math.max(0, slots - sponsored.length - pins.length);
  let random: typeof pinned = [];
  if (open > 0) {
    const pool = await prisma.tool.findMany({
      where: {
        published: true,
        trending: false,
        ratingCount: { lt: BIG_NAME_REVIEWS },
        logoMediaId: { not: null },
        slug: { notIn: [...sponsoredSlugs, ...PINNED_FEATURED_SLUGS] },
      },
      select: { slug: true },
    });
    const chosen = weeklyShuffle(pool.map((t) => t.slug), weekNumber(now)).slice(0, open);
    const tools = await prisma.tool.findMany({ where: { slug: { in: chosen } }, include: TOOL_INCLUDE });
    random = chosen.map((slug) => tools.find((t) => t.slug === slug)!).filter(Boolean);
  }

  return { sponsored, picks: [...pins, ...random], weekStart: weekStart(now) };
}

/** Just the fields a compact tool row needs, for pages that list hundreds of tools. */
export async function getToolRows() {
  const rows = await prisma.tool.findMany({
    where: { published: true },
    select: {
      slug: true,
      name: true,
      tagline: true,
      pricing: true,
      logoMediaId: true,
      swatchFrom: true,
      swatchTo: true,
      trending: true,
      createdAt: true,
      category: { select: { slug: true } },
    },
    orderBy: [{ trending: "desc" }, { rating: "desc" }, { createdAt: "desc" }],
  });
  return rows.map((r) => ({
    slug: r.slug,
    name: r.name,
    tagline: r.tagline,
    pricing: PRICING_LABELS[r.pricing],
    logoMediaId: r.logoMediaId,
    swatch: [r.swatchFrom, r.swatchTo] as [string, string],
    trending: r.trending,
    createdAt: r.createdAt.getTime(),
    categorySlug: r.category.slug,
  }));
}

export type ToolRow = Awaited<ReturnType<typeof getToolRows>>[number];

export async function getToolBySlug(slug: string) {
  return prisma.tool.findUnique({
    where: { slug },
    include: TOOL_INCLUDE,
  });
}

export async function getAllToolSlugs() {
  const rows = await prisma.tool.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return rows.map((r) => r.slug);
}

export async function getAllCategorySlugs() {
  const rows = await prisma.category.findMany({ select: { slug: true } });
  return rows.map((r) => r.slug);
}

// Blog ----------

/** Published posts for lists and cards. Leaves out the post bodies, which
 *  run to tens of kilobytes each and are only needed on the post itself. */
export async function getPublishedPosts() {
  return prisma.blogPost.findMany({
    where: { published: true, publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
    select: {
      id: true,
      slug: true,
      title: true,
      excerpt: true,
      readingMinutes: true,
      thumbnailMediaId: true,
      publishedAt: true,
      metaKeywords: true,
      categories: { include: { category: true } },
    },
  });
}

export async function countPublishedPosts() {
  return prisma.blogPost.count({ where: { published: true, publishedAt: { lte: new Date() } } });
}

const RELATED_STOPWORDS = new Set(
  "ai the a an and or of for to in on with vs best top free review reviews how use using your you is are what which tool tools app apps 2025 2026 2027 guide picks compared plans pricing".split(" "),
);

function topicWords(text: string | null | undefined): Set<string> {
  return new Set(
    (text ?? "")
      .toLowerCase()
      .split(/[^a-z0-9.]+/)
      .map((w) => w.replace(/^\.+|\.+$/g, ""))
      .filter((w) => w.length > 2 && !RELATED_STOPWORDS.has(w)),
  );
}

/**
 * "Keep reading" for a post: the posts that share the most topic words with
 * it (title and search keywords), with a nudge for posts this one already
 * links to. Falls back to the newest posts when nothing overlaps.
 */
export function pickRelatedPosts<
  T extends { id: string; slug: string; title: string; metaKeywords: string | null },
>(post: { id: string; title: string; metaKeywords: string | null; contentHtml: string }, all: T[], take = 3): T[] {
  const words = topicWords(`${post.title} ${post.metaKeywords ?? ""}`);
  const scored = all
    .filter((p) => p.id !== post.id)
    .map((p, index) => {
      const theirs = topicWords(`${p.title} ${p.metaKeywords ?? ""}`);
      let shared = 0;
      for (const w of theirs) if (words.has(w)) shared++;
      const score = shared / Math.sqrt(Math.max(theirs.size, 1)) + (post.contentHtml.includes(`/blog/${p.slug}"`) ? 0.5 : 0);
      return { p, score, index };
    });
  return scored
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, take)
    .map((s) => s.p);
}

export async function getPostBySlug(slug: string) {
  return prisma.blogPost.findUnique({
    where: { slug },
    include: {
      author: true,
      categories: { include: { category: true } },
      thumbnail: true,
      ogImage: true,
    },
  });
}

export async function getAllPostSlugs() {
  const rows = await prisma.blogPost.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return rows.map((r) => r.slug);
}

export async function getBlogCategories() {
  return prisma.blogCategory.findMany({
    orderBy: { sortOrder: "asc" },
  });
}

// Settings ----------

export async function getSetting<T = unknown>(key: string): Promise<T | null> {
  const s = await prisma.setting.findUnique({ where: { key } });
  return (s?.value as T) ?? null;
}

export async function getAllSettings() {
  const rows = await prisma.setting.findMany();
  const out: Record<string, unknown> = {};
  for (const r of rows) out[r.key] = r.value;
  return out;
}

// Stats (admin dashboard) ----------

export async function getDashboardStats() {
  const since7 = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [pending, totalTools, publishedTools, totalCategories, posts, drafts, totalSubs, checkoutClicks, checkoutClicks7, paidCheckouts] =
    await Promise.all([
      prisma.submission.count({ where: { status: "PENDING" } }),
      prisma.tool.count(),
      prisma.tool.count({ where: { published: true } }),
      prisma.category.count(),
      prisma.blogPost.count({ where: { published: true } }),
      prisma.blogPost.count({ where: { published: false } }),
      prisma.submission.count(),
      // Checkout tracking is a side table; it must never take the dashboard down.
      prisma.checkoutClick.count().catch(() => 0),
      prisma.checkoutClick.count({ where: { createdAt: { gte: since7 } } }).catch(() => 0),
      prisma.checkoutClick.count({ where: { paidAt: { not: null } } }).catch(() => 0),
    ]);
  return { pending, totalTools, publishedTools, totalCategories, posts, drafts, totalSubs, checkoutClicks, checkoutClicks7, paidCheckouts };
}
