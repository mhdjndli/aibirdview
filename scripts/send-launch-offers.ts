// Emails the one-time Launch offer (LAUNCH_INTRO, launchIntroOfferEmail) to
// people whose free review is still a week or more away: one email per
// person, about their oldest waiting tool. It stands in for the day-7
// reminder, so nobody gets both: people who already had a reminder are
// skipped, and the waiting submissions of everyone emailed are marked as
// reminded. Each send is logged in the Setting "launchIntroOffers", which is
// also what lets checkout charge the lower price for that submission.
// Addresses that unsubscribed from offers are skipped.
//
// Dry run (the default) lists who would get it and sends nothing:
//   npx tsx --env-file=.env.local --tsconfig tsconfig.json scripts/send-launch-offers.ts
// Send for real:
//   SITE_URL=https://aibirdview.com npx tsx --env-file=.env.local --tsconfig tsconfig.json scripts/send-launch-offers.ts --send
// Send one submission's email to another address as a test (not logged, so
// its Launch link won't get the lower price):
//   SITE_URL=https://aibirdview.com npx tsx --env-file=.env.local --tsconfig tsconfig.json scripts/send-launch-offers.ts --submission=<id> --test-to=<email>
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { launchIntroOfferEmail } from "@/lib/emails/submission-emails";
import { submissionOfferLinks } from "@/lib/offers";
import { LAUNCH_INTRO } from "@/lib/featured";
import { formatPrice } from "@/lib/stripe";
import { logIntroSent, readIntroLog } from "@/lib/launch-intro";
import { optOutHeaders, optOutUrl, optedOutEmails } from "@/lib/email-optout";
import { SITE } from "@/lib/site";

const DAY = 24 * 60 * 60 * 1000;
/** Only people whose free review is at least this many days away get the offer. */
const MIN_DAYS_LEFT = 7;

const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const flag = (name: string) => process.argv.includes(`--${name}`);

/** Lowercased address with any +alias removed, so one person counts once (as the reminder job does). */
function baseEmail(email: string) {
  const [local, domain] = email.trim().toLowerCase().split("@");
  return `${local.split("+")[0]}@${domain}`;
}

const longDay = (d: Date) => d.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });

async function main() {
  const send = flag("send");
  const testTo = arg("test-to");
  const only = arg("submission");
  const limit = Number(arg("limit") ?? Infinity);
  if ((send || testTo) && SITE.url !== "https://aibirdview.com") {
    throw new Error(`SITE_URL is ${SITE.url}; run with SITE_URL=https://aibirdview.com so the links work`);
  }
  if (testTo && !only) throw new Error("--test-to needs --submission=<id>");
  if (send && testTo) throw new Error("Pass --send or --test-to, not both");
  const now = new Date();
  if (now >= LAUNCH_INTRO.endsAt) throw new Error(`The offer ended on ${LAUNCH_INTRO.lastDay}`);

  const [log, optedOut] = await Promise.all([readIntroLog(), optedOutEmails()]);
  const offered = new Set(Object.values(log).map((e) => baseEmail(e.email)));
  const reminded = new Set(
    (await prisma.submission.findMany({ where: { reminderSentAt: { not: null } }, select: { email: true } })).map((s) =>
      baseEmail(s.email)
    )
  );

  // Everything still waiting for a free review, oldest first.
  const waiting = await prisma.submission.findMany({
    where: { status: "PENDING", paidAt: null, fastTrack: false, featuredPlacements: { none: {} } },
    orderBy: { createdAt: "asc" },
    select: { id: true, name: true, contactName: true, email: true, publishBy: true, reminderSentAt: true },
  });
  const people = new Map<string, typeof waiting>();
  for (const sub of waiting) {
    const key = baseEmail(sub.email);
    people.set(key, [...(people.get(key) ?? []), sub]);
  }

  const dueAfter = new Date(now.getTime() + MIN_DAYS_LEFT * DAY);
  const skipped = { offered: 0, reminded: 0, optedOut: 0 };
  const offers: { person: string; sub: (typeof waiting)[number]; claim: string[] }[] = [];
  for (const [person, subs] of people) {
    const sub = only ? subs.find((s) => s.id === only) : subs.find((s) => s.publishBy && s.publishBy >= dueAfter);
    if (!sub) continue;
    if (!testTo) {
      if (offered.has(person)) { skipped.offered++; continue; } // prettier-ignore
      if (reminded.has(person)) { skipped.reminded++; continue; } // prettier-ignore
      if (subs.some((s) => optedOut.has(s.email.trim().toLowerCase()))) { skipped.optedOut++; continue; } // prettier-ignore
    }
    offers.push({ person, sub, claim: subs.filter((s) => !s.reminderSentAt).map((s) => s.id) });
    if (offers.length >= limit) break;
  }
  if (only && offers.length === 0) throw new Error(`Submission ${only} isn't waiting for a free review`);

  const verb = send || testTo ? "to send" : "(dry run, nothing sent)";
  console.log(`${offers.length} offer${offers.length === 1 ? "" : "s"} ${verb}. Skipped: ${JSON.stringify(skipped)}`);
  const byDue = new Map<string, number>();
  for (const { sub } of offers) byDue.set(longDay(sub.publishBy!), (byDue.get(longDay(sub.publishBy!)) ?? 0) + 1);
  console.log(`Free review due: ${[...byDue].map(([d, n]) => `${d} ${n}`).join(", ")}`);

  const introPrice = formatPrice(LAUNCH_INTRO.cents);
  let sent = 0;
  let failed = 0;
  for (const [i, { sub, claim }] of offers.entries()) {
    if (!send && !testTo) {
      if (i < 15) console.log(`would send: ${sub.name} (due ${longDay(sub.publishBy!)}) to ${sub.email.replace(/^(.).*@/, "$1…@")}`);
      continue;
    }
    const to = testTo ?? sub.email;
    const unsubscribeUrl = await optOutUrl(to);
    const links = submissionOfferLinks(sub.id, "introoffer");
    const mail = launchIntroOfferEmail({
      toolName: sub.name,
      contactName: sub.contactName.trim().split(/\s+/)[0] || "there",
      dueBy: longDay(sub.publishBy!),
      endsOn: LAUNCH_INTRO.lastDay,
      introPrice,
      offer: { ...links, launchUrl: `${links.launchUrl}&offer=${LAUNCH_INTRO.id}` },
      unsubscribeUrl,
    });

    // Claim the person's waiting submissions first, so the hourly reminder
    // can't email them too. Fewer than expected means it just did: skip.
    const claimedAt = new Date();
    if (!testTo) {
      const claimed = await prisma.submission.updateMany({
        where: { id: { in: claim }, reminderSentAt: null },
        data: { reminderSentAt: claimedAt },
      });
      if (claimed.count < claim.length) {
        console.log(`skipped: ${sub.name}: reminded in the meantime`);
        continue;
      }
    }

    const res = await sendEmail({
      to,
      subject: testTo ? `[Test] ${mail.subject}` : mail.subject,
      html: mail.html,
      text: mail.text,
      tags: [{ name: "type", value: testTo ? "test" : "launch_intro_offer" }],
      headers: optOutHeaders(unsubscribeUrl),
    });
    if (res.ok) {
      sent++;
      if (!testTo) await logIntroSent(sub.id, sub.email); // after every send, so a stopped run never offers twice
      console.log(`sent: ${sub.name} (${res.id})`);
    } else {
      failed++;
      if (!testTo) {
        await prisma.submission.updateMany({
          where: { id: { in: claim }, reminderSentAt: claimedAt },
          data: { reminderSentAt: null },
        });
      }
      console.log(`FAILED: ${sub.name}: ${res.error}`);
    }
    await new Promise((r) => setTimeout(r, 600)); // stay under Resend's 2 requests a second
  }
  if (send || testTo) console.log(`Done: ${sent} sent, ${failed} failed.`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
