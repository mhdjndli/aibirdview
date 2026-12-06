import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const resend = apiKey ? new Resend(apiKey) : null;

export const EMAIL_FROM =
  process.env.EMAIL_FROM || "AI BirdView <support@aibirdview.com>";

// Where admin notifications go. Defaults to the bare address from EMAIL_FROM.
export const ADMIN_NOTIFY_EMAIL =
  process.env.ADMIN_NOTIFY_EMAIL || "support@aibirdview.com";

export type SendArgs = {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  tags?: { name: string; value: string }[];
  /** Extra headers, e.g. optOutHeaders() on offer emails. */
  headers?: Record<string, string>;
};

/**
 * Send an email via Resend. Throws nothing, failures are logged but never
 * break the request flow that called us (e.g. a tool submission must succeed
 * even if email delivery flakes).
 */
export async function sendEmail(args: SendArgs): Promise<{ ok: boolean; id?: string; error?: string }> {
  if (!resend) {
    console.warn("[email] RESEND_API_KEY missing, skipping send", { subject: args.subject });
    return { ok: false, error: "RESEND_API_KEY not configured" };
  }
  try {
    const res = await resend.emails.send({
      from: EMAIL_FROM,
      to: args.to,
      subject: args.subject,
      html: args.html,
      text: args.text,
      replyTo: args.replyTo,
      tags: args.tags,
      headers: args.headers,
    });
    if (res.error) {
      console.error("[email] Resend error", res.error);
      return { ok: false, error: res.error.message };
    }
    return { ok: true, id: res.data?.id };
  } catch (err) {
    console.error("[email] Send threw", err);
    return { ok: false, error: (err as Error).message };
  }
}

export type SentEmail = {
  id: string;
  to: string[];
  from: string;
  subject: string;
  createdAt: string;
  lastEvent: string;
};

/**
 * One page (up to 100) of emails sent through Resend, newest first. The
 * Resend account is shared with other projects, so only mail sent from
 * aibirdview.com is returned. `next` is the cursor for the following page.
 */
export async function listSentEmails(after?: string): Promise<{ emails: SentEmail[]; next: string | null }> {
  if (!resend) throw new Error("RESEND_API_KEY is not configured.");
  const res = await resend.emails.list({ limit: 100, ...(after ? { after } : {}) });
  if (res.error) throw new Error(res.error.message);
  const page = res.data?.data ?? [];
  return {
    emails: page
      .filter((e) => /@aibirdview\.com>?$/i.test(e.from.trim()))
      .map((e) => ({
        id: e.id,
        to: e.to,
        from: e.from,
        subject: e.subject,
        // Resend sends "2026-12-04 19:29:25.600000+00"; make it ISO 8601.
        createdAt: new Date(e.created_at.replace(" ", "T").replace(/\+00$/, "Z")).toISOString(),
        lastEvent: e.last_event,
      })),
    next: res.data?.has_more && page.length > 0 ? page[page.length - 1].id : null,
  };
}
