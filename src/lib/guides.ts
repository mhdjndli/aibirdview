import { prisma } from "@/lib/prisma";
import { CATEGORY_SEO } from "@/lib/seo";
import { GUIDE_SPOT } from "@/lib/featured";
import { PRICING_LABELS } from "@/lib/queries";
import type { GuideTool } from "@/lib/guide-html";

// Best-of guides and the paid spots in them (GuideSpot). A guide is a
// published list post ("best-..." or "...-alternatives") that CATEGORY_SEO
// lists for a category; a tool can buy a spot only in its own category's
// guides, so every sponsored pick is relevant to the guide it's in.

// In CATEGORY_SEO but not lists a maker's tool belongs in: prompts, an
// explainer about ChatGPT ads, and benchmark sites.
const NOT_TOOL_LISTS = new Set(["best-chatgpt-prompts", "chatgpt-ads-free-alternatives", "artificial-analysis-alternatives"]);

function isToolList(slug: string) {
  return (slug.startsWith("best-") || slug.endsWith("-alternatives")) && !NOT_TOOL_LISTS.has(slug);
}

/** Category guides by slug: the guides that sell spots. */
const GUIDE_CATEGORY = new Map(
  Object.entries(CATEGORY_SEO).flatMap(([category, { guides }]) =>
    guides.filter(isToolList).map((slug) => [slug, category] as const),
  ),
);

/**
 * Spots are extras on pages that must render anyway, so a failed read gives
 * null (shown as no spots, and no spots for sale) rather than an error page.
 */
async function spotRead<T>(what: string, read: Promise<T[]>): Promise<T[] | null> {
  try {
    return await read;
  } catch (err) {
    console.error(`[guides] Couldn't read ${what}`, (err as Error).message);
    return null;
  }
}

/**
 * A guide's name without the year and subtitle, for subject lines:
 * "The Best AI Writing Tools in 2026: 12 Picks by Use Case" is "Best AI Writing Tools".
 */
export function guideShortName(title: string) {
  return title
    .replace(/^the\s+/i, "")
    .split(/:\s|\s\(|\s[-–—]\s|,\s/)[0]
    .replace(/\s+(in|for|of)\s+([A-Z][a-z]+\s+)?20\d\d$/, "")
    .trim();
}

/** The category whose tools can buy a spot in this guide, or null if it doesn't sell spots. */
export function guideCategory(postSlug: string): string | null {
  return GUIDE_CATEGORY.get(postSlug) ?? null;
}

/** The listed tools a guide links to, for logos and Visit links. */
export async function guideTools(slugs: string[]): Promise<Map<string, GuideTool>> {
  if (slugs.length === 0) return new Map();
  const now = new Date();
  const tools = await prisma.tool.findMany({
    where: { slug: { in: slugs }, published: true },
    select: { slug: true, name: true, url: true, logoMediaId: true, featuredUntil: true },
  });
  return new Map(
    tools.map((t) => [
      t.slug,
      { slug: t.slug, name: t.name, url: t.url, logoMediaId: t.logoMediaId, sponsored: Boolean(t.featuredUntil && t.featuredUntil > now) },
    ]),
  );
}

export type SponsoredPick = GuideTool & { tagline: string; pricing: string; priceFrom: string | null };

/** The paid spots running in a guide now, oldest first; null if they couldn't be read. */
export async function sponsoredPicks(postSlug: string): Promise<SponsoredPick[] | null> {
  const now = new Date();
  const spots = await spotRead("sponsored picks", prisma.guideSpot.findMany({
    where: { postSlug, refundedAt: null, startsAt: { lte: now }, endsAt: { gt: now }, tool: { published: true } },
    orderBy: { startsAt: "asc" },
    select: {
      tool: {
        select: { slug: true, name: true, url: true, logoMediaId: true, tagline: true, pricing: true, priceFrom: true },
      },
    },
  }));
  if (!spots) return null;
  const seen = new Set<string>();
  return spots
    .filter(({ tool }) => !seen.has(tool.slug) && seen.add(tool.slug))
    .map(({ tool }) => ({ ...tool, pricing: PRICING_LABELS[tool.pricing], sponsored: true }));
}

/** Slugs of guides where the tool has a paid spot running now. */
export async function guidesWithSpot(toolId: string): Promise<string[]> {
  const spots = await spotRead("a tool's guide spots", prisma.guideSpot.findMany({
    where: { toolId, refundedAt: null, endsAt: { gt: new Date() } },
    select: { postSlug: true },
  }));
  return [...new Set((spots ?? []).map((s) => s.postSlug))];
}

/** A tool's guide spots that haven't ended, soonest first, for its owner. */
export async function toolGuideSpots(toolId: string) {
  const spots = await spotRead("a tool's guide spots", prisma.guideSpot.findMany({
    where: { toolId, refundedAt: null, endsAt: { gt: new Date() } },
    orderBy: { endsAt: "asc" },
    select: { postSlug: true, startsAt: true, endsAt: true },
  }));
  return spots ?? [];
}

export type GuideOption = {
  slug: string;
  title: string;
  /** Paid spots running now. */
  taken: number;
  /** This tool already has a spot running in it. */
  mine: boolean;
};

/** The published list guides for a tool's category, best fit for the tool first. */
export async function categoryGuides(tool: { name: string; tagline: string; categorySlug: string }) {
  const slugs = (CATEGORY_SEO[tool.categorySlug]?.guides ?? []).filter(isToolList);
  if (slugs.length === 0) return [];
  const posts = await prisma.blogPost.findMany({
    where: { slug: { in: slugs }, published: true, publishedAt: { lte: new Date() } },
    select: { slug: true, title: true },
  });
  const words = fitWords(`${tool.name} ${tool.tagline}`);
  const fit = (slug: string) => fitScore(slug, words) - slugs.indexOf(slug) / 100;
  return posts.sort((a, b) => fit(b.slug) - fit(a.slug));
}

/**
 * The guides a tool can buy a spot in, best fit first, with the spots taken
 * in each. Empty if the spots can't be read.
 */
export async function guideOptions(tool: {
  id: string;
  name: string;
  tagline: string;
  categorySlug: string;
}): Promise<GuideOption[]> {
  const guides = await categoryGuides(tool);
  if (guides.length === 0) return [];
  const spots = await spotRead("guide spots", prisma.guideSpot.findMany({
    where: { postSlug: { in: guides.map((g) => g.slug) }, refundedAt: null, endsAt: { gt: new Date() } },
    select: { postSlug: true, toolId: true },
  }));
  // Without the spots we can't tell which guides have room, so none are for sale.
  if (!spots) return [];
  return guides.map((g) => ({
    slug: g.slug,
    title: g.title,
    taken: spots.filter((s) => s.postSlug === g.slug).length,
    mine: spots.some((s) => s.postSlug === g.slug && s.toolId === tool.id),
  }));
}

/** True while the guide has a free spot and the tool isn't in it yet. */
export function canBuySpot(option: GuideOption) {
  return !option.mine && option.taken < GUIDE_SPOT.perGuide;
}

/**
 * The guide named in a checkout request, if this tool can buy a spot in it
 * now: a published guide for its category, with room, that it isn't in yet.
 */
export async function buyableGuide(
  tool: { id: string; name: string; tagline: string; categorySlug: string },
  guideSlug: string | null | undefined,
): Promise<GuideOption | null> {
  if (!guideSlug) return null;
  const option = (await guideOptions(tool)).find((o) => o.slug === guideSlug);
  return option && canBuySpot(option) ? option : null;
}

// "best-ai-image-upscalers" fits "Upscale photos to 4K" better than
// "best-ai-logo-generators" does. Plain word overlap on stems is enough to
// put the closest guide first; the maker still picks.
const STOP = new Set(["best", "ai", "the", "and", "for", "tools", "tool", "free", "with", "your", "you", "app", "online"]);

function stem(w: string) {
  return w.replace(/(ing|ers|er|es|s|ion|ions|or|ors)$/, "").slice(0, 7);
}

function fitWords(text: string) {
  return new Set(
    text
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((w) => w.length > 2 && !STOP.has(w))
      .map(stem),
  );
}

function fitScore(guideSlug: string, words: Set<string>) {
  const guide = guideSlug.split("-").filter((w) => w.length > 2 && !STOP.has(w)).map(stem);
  const alternatives = guideSlug.endsWith("-alternatives") ? -0.5 : 0;
  return guide.filter((w) => words.has(w)).length + alternatives;
}
