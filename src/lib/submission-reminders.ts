import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { fastTrackReminderEmail } from "@/lib/emails/submission-emails";
import { submissionOffer } from "@/lib/offers";
import { fastTrackEnabled } from "@/lib/stripe";
import { optOutHeaders, optOutUrl, optedOutEmails } from "@/lib/email-optout";

// A week after a free submission, offer the paid same-day review once.
export const REMINDER_AFTER_DAYS = 7;
// Skip the reminder when the free review is due within this many days anyway.
const MIN_DAYS_LEFT = 3;
// Spreads a backlog over several hourly sweeps.
const MAX_PER_SWEEP = 25;

const DAY_MS = 24 * 60 * 60 * 1000;

/** Lowercased address with any +alias removed, so one sender counts once. */
function baseEmail(email: string) {
  const [local, domain] = email.trim().toLowerCase().split("@");
  return `${local.split("+")[0]}@${domain}`;
}

export type ReminderResult = { sent: string[]; failed: string[] };

/**
 * Emails the day-7 same-day review offer for free submissions still waiting.
 * One email per sender per week: someone who submitted ten tools hears about
 * one of them, and the rest are marked as reminded too. Senders who
 * unsubscribed from offers are marked as reminded without an email.
 */
export async function sendFastTrackReminders(): Promise<ReminderResult> {
  const result: ReminderResult = { sent: [], failed: [] };
  if (!fastTrackEnabled()) return result;

  const now = Date.now();
  const due = await prisma.submission.findMany({
    where: {
      status: "PENDING",
      paidAt: null,
      fastTrack: false,
      reminderSentAt: null,
      createdAt: { lte: new Date(now - REMINDER_AFTER_DAYS * DAY_MS) },
      publishBy: { gte: new Date(now + MIN_DAYS_LEFT * DAY_MS) },
      featuredPlacements: { none: {} },
    },
    select: { id: true, name: true, contactName: true, email: true, publishBy: true },
    orderBy: { createdAt: "asc" },
  });
  if (due.length === 0) return result;

  const recentlyReminded = new Set(
    (
      await prisma.submission.findMany({
        where: { reminderSentAt: { gte: new Date(now - 7 * DAY_MS) } },
        select: { email: true },
      })
    ).map((s) => baseEmail(s.email))
  );

  const optedOut = await optedOutEmails();
  const bySender = new Map<string, typeof due>();
  for (const sub of due) {
    const key = baseEmail(sub.email);
    bySender.set(key, [...(bySender.get(key) ?? []), sub]);
  }

  for (const [sender, subs] of bySender) {
    if (result.sent.length >= MAX_PER_SWEEP) break;
    if (recentlyReminded.has(sender)) continue;

    // Claim them first so an overlapping sweep can't send twice.
    const ids = subs.map((s) => s.id);
    const claimedAt = new Date();
    const claimed = await prisma.submission.updateMany({
      where: { id: { in: ids }, reminderSentAt: null },
      data: { reminderSentAt: claimedAt },
    });
    if (claimed.count === 0) continue;

    if (subs.some((s) => optedOut.has(s.email.trim().toLowerCase()))) continue;

    const sub = subs[0];
    const unsubscribeUrl = await optOutUrl(sub.email);
    const mail = fastTrackReminderEmail({
      toolName: sub.name,
      contactName: sub.contactName,
      dueBy: sub.publishBy!.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" }),
      offer: submissionOffer(sub.id, "reminder")!,
      unsubscribeUrl,
    });
    const sent = await sendEmail({
      to: sub.email,
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
      tags: [{ name: "type", value: "fast_track_reminder" }],
      headers: optOutHeaders(unsubscribeUrl),
    });

    if (sent.ok) {
      result.sent.push(sub.name);
    } else {
      // Release the claim so the next sweep tries again.
      await prisma.submission.updateMany({
        where: { id: { in: ids }, reminderSentAt: claimedAt },
        data: { reminderSentAt: null },
      });
      result.failed.push(sub.name);
    }
  }

  return result;
}
