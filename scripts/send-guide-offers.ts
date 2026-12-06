// Emails the makers of listed tools an offer of a Sponsored pick in the
// best-of guide that fits their tool best (guideSpotOfferEmail). Each tool is
// offered once: offered tools are kept in the Setting "guideOffersSent".
// Addresses that unsubscribed from offers are skipped.
//
// Dry run (the default) lists who would get it and sends nothing:
//   npx tsx --env-file=.env.local --tsconfig tsconfig.json scripts/send-guide-offers.ts --limit=50
// Send for real:
//   SITE_URL=https://aibirdview.com npx tsx --env-file=.env.local --tsconfig tsconfig.json scripts/send-guide-offers.ts --limit=50 --send
// Send one tool's email to another address as a test (not logged):
//   SITE_URL=https://aibirdview.com npx tsx --env-file=.env.local --tsconfig tsconfig.json scripts/send-guide-offers.ts --tool=<slug> --test-to=<email>
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { guideSpotOfferEmail } from "@/lib/emails/submission-emails";
import { canBuySpot, guideOptions, guideShortName, guideTools } from "@/lib/guides";
import { decorateGuide, linkedToolSlugs } from "@/lib/guide-html";
import { toolCheckoutLink } from "@/lib/checkout";
import { GUIDE_SPOT } from "@/lib/featured";
import { formatPrice } from "@/lib/stripe";
import { SITE } from "@/lib/site";
import { optOutHeaders, optOutUrl, optedOutEmails } from "@/lib/email-optout";

const LOG_KEY = "guideOffersSent";

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const flag = (name: string) => process.argv.includes(`--${name}`);

type Log = Record<string, { guide: string; sentAt: string }>;

async function readLog(): Promise<Log> {
  const row = await prisma.setting.findUnique({ where: { key: LOG_KEY } });
  return (row?.value as Log | undefined) ?? {};
}

async function writeLog(log: Log) {
  await prisma.setting.upsert({ where: { key: LOG_KEY }, create: { key: LOG_KEY, value: log }, update: { value: log } });
}

/** The listed tools a guide ranks, in its order. */
const rankedCache = new Map<string, { title: string; ranks: string[] }>();
async function guideRanks(slug: string) {
  const cached = rankedCache.get(slug);
  if (cached) return cached;
  const post = await prisma.blogPost.findUniqueOrThrow({ where: { slug }, select: { title: true, contentHtml: true } });
  const { entries } = decorateGuide(post.contentHtml, await guideTools(linkedToolSlugs(post.contentHtml)));
  const result = { title: post.title, ranks: entries.map((t) => t.name) };
  rankedCache.set(slug, result);
  return result;
}

async function main() {
  const send = flag("send");
  const testTo = arg("test-to");
  const only = arg("tool");
  const limit = Number(arg("limit") ?? 50);
  if ((send || testTo) && SITE.url !== "https://aibirdview.com") {
    throw new Error(`SITE_URL is ${SITE.url}; run with SITE_URL=https://aibirdview.com so the links work`);
  }
  if (testTo && !only) throw new Error("--test-to needs --tool=<slug>");

  const log = await readLog();
  const optedOut = await optedOutEmails();
  const tools = await prisma.tool.findMany({
    where: {
      published: true,
      ...(only ? { slug: only } : {}),
      owners: { some: { status: "ACTIVE" } },
    },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      slug: true,
      name: true,
      tagline: true,
      category: { select: { slug: true } },
      submission: { select: { contactName: true, email: true } },
      owners: { where: { status: "ACTIVE" }, select: { email: true }, orderBy: { createdAt: "asc" } },
    },
  });

  const seen = new Set<string>();
  const offers = [];
  for (const tool of tools) {
    if (!testTo && log[tool.slug]) continue; // offered before
    const email = (tool.submission?.email ?? tool.owners[0]?.email ?? "").trim().toLowerCase();
    if (!email || (!testTo && seen.has(email))) continue; // one email per person per run
    if (!testTo && optedOut.has(email)) continue; // unsubscribed from offers
    const options = await guideOptions({ ...tool, categorySlug: tool.category.slug });
    if (options.some((o) => o.mine)) continue; // already bought one
    const guide = options.find(canBuySpot);
    if (!guide) continue;
    seen.add(email);
    offers.push({ tool, email, guide });
    if (offers.length >= limit) break;
  }

  console.log(`${offers.length} offer${offers.length === 1 ? "" : "s"} ${send || testTo ? "to send" : "(dry run, nothing sent)"}`);
  const perGuide = new Map<string, number>();
  for (const o of offers) perGuide.set(o.guide.slug, (perGuide.get(o.guide.slug) ?? 0) + 1);
  for (const [slug, n] of [...perGuide].sort((a, b) => b[1] - a[1])) console.log(`  ${String(n).padStart(3)}  ${slug}`);

  for (const { tool, email, guide } of offers) {
    const { title, ranks } = await guideRanks(guide.slug);
    const unsubscribeUrl = await optOutUrl(testTo ?? email);
    const mail = guideSpotOfferEmail({
      toolName: tool.name,
      contactName: tool.submission?.contactName?.trim().split(/\s+/)[0] || null,
      guide: {
        name: guideShortName(title),
        title,
        url: `${SITE.url}/blog/${guide.slug}`,
        ranks,
        rankedCount: ranks.length,
        openSpots: GUIDE_SPOT.perGuide - guide.taken,
      },
      price: formatPrice(GUIDE_SPOT.cents),
      period: GUIDE_SPOT.days === 365 ? "a year" : `${GUIDE_SPOT.days} days`,
      perGuide: GUIDE_SPOT.perGuide,
      checkoutUrl: toolCheckoutLink(tool.id, "guide", "guideoffer", guide.slug),
      accountUrl: `${SITE.url}/account/tools/${tool.slug}#guide-spot`,
      unsubscribeUrl,
    });
    if (!send && !testTo) {
      console.log(`would send: ${tool.name} -> ${guide.slug} | "${mail.subject}"`);
      continue;
    }
    const res = await sendEmail({
      to: testTo ?? email,
      subject: testTo ? `[Test] ${mail.subject}` : mail.subject,
      html: mail.html,
      text: mail.text,
      tags: [{ name: "type", value: testTo ? "test" : "guide_offer" }],
      headers: optOutHeaders(unsubscribeUrl),
    });
    console.log(`${res.ok ? "sent" : "FAILED"}: ${tool.name} -> ${guide.slug}${res.ok ? ` (${res.id})` : `: ${res.error}`}`);
    if (res.ok && !testTo) {
      log[tool.slug] = { guide: guide.slug, sentAt: new Date().toISOString() };
      await writeLog(log); // after every send, so a stopped run never offers twice
    }
    await new Promise((r) => setTimeout(r, 600)); // stay under Resend's 2 requests a second
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
