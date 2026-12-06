import { prisma } from "@/lib/prisma";

// First-party stats: page views, clicks out to tools and other sites, and
// where visits come from, counted per day in DailyStat. The browser side is
// src/instrumentation-client.ts; it posts to /api/e. No cookies, no IPs and
// nothing personal is stored.

/** Crawlers, link previews, monitors and scripts. Browsers' user agents contain none of these. */
const BOT_UA =
  /bot\b|bot\/|crawl|spider|slurp|preview|headless|lighthouse|pagespeed|gtmetrix|pingdom|uptime|python|curl|wget|httpclient|http-client|axios|node-fetch|undici|go-http|java\/|okhttp|scrapy|feedfetcher|facebookexternalhit|embedly|whatsapp|telegram|discord|slack|ahrefs|semrush|mj12|dataforseo|petal|yandex|baidu|bytespider|gptbot|claudebot|perplexity|ccbot|amazonbot|applebot|duckduck|seznam|sogou|archive/i;

export function isBot(userAgent: string) {
  return !userAgent || BOT_UA.test(userAgent);
}

/** Pages not worth counting: private, admin and API paths. */
const SKIP_PATH = /^\/(admin|account|api|signin|claim)(\/|$)/;
const PATH = /^\/[a-z0-9\-._~/%]*$/i;
const SLUG = /^[a-z0-9-]{1,120}$/;
const HOST = /^[a-z0-9.-]{1,100}$/;

export type StatEvent = { kind: "view" | "out" | "ext" | "ref"; key: string };

/** Turns a beacon payload into the counts it may add. Anything malformed is dropped. */
export function parseBeacon(body: unknown, ownHost: string): StatEvent[] {
  if (!body || typeof body !== "object") return [];
  const b = body as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const host = (v: unknown) => str(v).toLowerCase().replace(/^www\./, "");

  if (b.t === "view") {
    let path = str(b.p).slice(0, 200);
    if (path.length > 1) path = path.replace(/\/+$/, "");
    if (!PATH.test(path) || SKIP_PATH.test(path)) return [];
    const events: StatEvent[] = [{ kind: "view", key: path }];
    const ref = host(b.r);
    if (ref && HOST.test(ref) && ref !== ownHost) events.push({ kind: "ref", key: ref });
    return events;
  }
  if (b.t === "out") {
    const slug = str(b.s);
    return SLUG.test(slug) ? [{ kind: "out", key: slug }] : [];
  }
  if (b.t === "ext") {
    const h = host(b.h);
    return h && HOST.test(h) && h !== ownHost ? [{ kind: "ext", key: h }] : [];
  }
  return [];
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

/** Adds one to today's count. Clicks out are only counted for tools that exist. */
export async function bump({ kind, key }: StatEvent) {
  const day = today();
  if (kind === "out") {
    await prisma.$executeRaw`
      INSERT INTO "DailyStat" ("day", "kind", "key", "count")
      SELECT ${day}::date, 'out', ${key}, 1
      WHERE EXISTS (SELECT 1 FROM "Tool" WHERE "slug" = ${key})
      ON CONFLICT ("day", "kind", "key") DO UPDATE SET "count" = "DailyStat"."count" + 1`;
    return;
  }
  await prisma.$executeRaw`
    INSERT INTO "DailyStat" ("day", "kind", "key", "count")
    VALUES (${day}::date, ${kind}, ${key}, 1)
    ON CONFLICT ("day", "kind", "key") DO UPDATE SET "count" = "DailyStat"."count" + 1`;
}

/** Midnight UTC, `days` days ago. */
export function daysAgo(days: number) {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  d.setUTCDate(d.getUTCDate() - days);
  return d;
}

export type ToolNumbers = { views: number; clicks: number };

/** Page views and clicks to the tool's site over the last `days` days, per slug. */
export async function toolNumbers(slugs: string[], days = 30): Promise<Map<string, ToolNumbers>> {
  const out = new Map<string, ToolNumbers>(slugs.map((s) => [s, { views: 0, clicks: 0 }]));
  if (slugs.length === 0) return out;
  const rows = await prisma.dailyStat.groupBy({
    by: ["kind", "key"],
    where: {
      day: { gte: daysAgo(days) },
      OR: [
        { kind: "view", key: { in: slugs.map((s) => `/tools/${s}`) } },
        { kind: "out", key: { in: slugs } },
      ],
    },
    _sum: { count: true },
  });
  for (const r of rows) {
    const slug = r.kind === "view" ? r.key.slice("/tools/".length) : r.key;
    const n = out.get(slug);
    if (!n) continue;
    if (r.kind === "view") n.views += r._sum.count ?? 0;
    else n.clicks += r._sum.count ?? 0;
  }
  return out;
}

/** When counting started, so pages can say "since <date>" while there's less than a full window. */
export async function statsSince(): Promise<Date | null> {
  const first = await prisma.dailyStat.findFirst({ orderBy: { day: "asc" }, select: { day: true } });
  return first?.day ?? null;
}
