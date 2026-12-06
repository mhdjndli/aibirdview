import { randomBytes } from "crypto";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { newsletterConfirmEmail } from "@/lib/emails/submission-emails";
import { SITE } from "@/lib/site";

// The newsletter list. Sign-ups are double opt-in: an address joins (ACTIVE)
// only after its owner clicks the link in the confirmation email, except on
// forms where they already confirmed the address with a code.

export const NEWSLETTER_SOURCES = ["footer", "guide", "page", "submit"] as const;
export type NewsletterSource = (typeof NEWSLETTER_SOURCES)[number];

export function newsletterSource(value: unknown): NewsletterSource | null {
  return NEWSLETTER_SOURCES.includes(value as NewsletterSource) ? (value as NewsletterSource) : null;
}

/** Don't send a second confirmation to the same address within this window. */
const RESEND_AFTER_MS = 2 * 60 * 1000;

function newToken() {
  return randomBytes(24).toString("base64url");
}

export function unsubscribeUrl(token: string) {
  return `${SITE.url}/api/newsletter/unsubscribe?token=${token}`;
}

/** Signs an address up and emails the confirmation link. */
export async function subscribe(email: string, source: NewsletterSource | null): Promise<"sent" | "active" | "wait"> {
  const existing = await prisma.subscriber.findUnique({ where: { email } });
  if (existing?.status === "ACTIVE") return "active";
  if (existing?.confirmSentAt && Date.now() - existing.confirmSentAt.getTime() < RESEND_AFTER_MS) return "wait";

  const sub = existing
    ? await prisma.subscriber.update({
        where: { email },
        data: { status: "PENDING", confirmSentAt: new Date(), source: existing.source ?? source },
      })
    : await prisma.subscriber.create({
        data: { email, source, token: newToken(), confirmSentAt: new Date() },
      });

  const mail = newsletterConfirmEmail({
    confirmUrl: `${SITE.url}/api/newsletter/confirm?token=${sub.token}`,
  });
  await sendEmail({ to: email, ...mail, tags: [{ name: "type", value: "newsletter_confirm" }] });
  return "sent";
}

/** Adds an address its owner already confirmed with a code, after they ticked the box. */
export async function subscribeConfirmed(email: string, source: NewsletterSource) {
  const now = new Date();
  await prisma.subscriber.upsert({
    where: { email },
    create: { email, source, token: newToken(), status: "ACTIVE", confirmedAt: now },
    update: { status: "ACTIVE", confirmedAt: now, unsubscribedAt: null },
  });
}

export async function confirmSubscription(token: string) {
  const res = await prisma.subscriber.updateMany({
    where: { token, status: { not: "UNSUBSCRIBED" } },
    data: { status: "ACTIVE", confirmedAt: new Date() },
  });
  return res.count > 0;
}

export async function unsubscribe(token: string) {
  const res = await prisma.subscriber.updateMany({
    where: { token },
    data: { status: "UNSUBSCRIBED", unsubscribedAt: new Date() },
  });
  return res.count > 0;
}
