import { allow, clientIp } from "@/lib/rate-limit";
import { bump, isBot, parseBeacon } from "@/lib/stats";
import { SITE } from "@/lib/site";

// POST /api/e: page views and outbound clicks from the in-page beacon
// (src/instrumentation-client.ts), counted per day in DailyStat. Always
// answers 204 so the browser never retries and nothing leaks back.
const OWN_HOST = new URL(SITE.url).hostname.replace(/^www\./, "");
const done = () => new Response(null, { status: 204 });

export async function POST(req: Request) {
  // Crawlers, and admins checking their own site, don't count.
  if (isBot(req.headers.get("user-agent") ?? "")) return done();
  if (/authjs\.session-token/.test(req.headers.get("cookie") ?? "")) return done();
  if (!allow(`e:${clientIp(req)}`, 200, 10 * 60 * 1000)) return done();

  const text = await req.text();
  if (text.length > 1000) return done();
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    return done();
  }

  try {
    for (const event of parseBeacon(body, OWN_HOST)) await bump(event);
  } catch (err) {
    console.error("[stats] Failed to record", (err as Error).message);
  }
  return done();
}

