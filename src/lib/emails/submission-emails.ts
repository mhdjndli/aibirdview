import { MAIL_ADDRESS, SITE } from "@/lib/site";

const KIWI_DARK = "#467434";
const INK_900 = "#1d1d1f";
const INK_700 = "#2c2c2e";
const INK_500 = "#6e6e73";
const INK_300 = "#d2d2d7";
const INK_100 = "#f5f5f7";
const INK_50 = "#fbfbfd";

function shell({ preheader, content, footer }: { preheader: string; content: string; footer?: string }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width" />
<meta name="color-scheme" content="light only" />
<title>${SITE.name}</title>
</head>
<body style="margin:0;padding:0;background:${INK_50};font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:${INK_900};-webkit-font-smoothing:antialiased;">
  <span style="display:none !important;visibility:hidden;mso-hide:all;font-size:1px;color:${INK_50};line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">${preheader}</span>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background:${INK_50};padding:32px 16px;">
    <tr><td align="center">
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:560px;background:#ffffff;border:1px solid ${INK_300};border-radius:18px;overflow:hidden;">
        <tr><td style="padding:24px 32px 8px;">
          <a href="${SITE.url}" style="text-decoration:none;display:inline-flex;align-items:center;gap:8px;">
            <img src="${SITE.url}/icon.png" width="32" height="32" alt="" style="display:inline-block;width:32px;height:32px;border:0;vertical-align:middle;" />
            <span style="font-size:16px;font-weight:600;letter-spacing:-0.022em;color:${INK_900};vertical-align:middle;">AI <span style="color:${KIWI_DARK};">BirdView</span></span>
          </a>
        </td></tr>
        ${content}
        <tr><td style="padding:24px 32px 28px;border-top:1px solid ${INK_100};color:${INK_500};font-size:12px;line-height:1.5;">
          ${footer ?? `You're receiving this email from <a href="${SITE.url}" style="color:${KIWI_DARK};text-decoration:none;">${SITE.url.replace(/^https?:\/\//,"")}</a>.`}
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// -------- Submitter confirmation --------

export function submitterConfirmationEmail(args: {
  toolName: string;
  contactName: string;
  websiteUrl: string;
  categoryName: string;
  freeDays: number;
  /** Checkout links for the paid options, when payments are on. */
  offer?: PaidOffer | null;
}) {
  const subject = `We've got ${args.toolName}: review starts now`;
  const when = `usually within ${args.freeDays} days`;
  const preheader = args.offer
    ? `Your submission is in the free queue (reviewed ${when}). Want it live today? Launch it for ${args.offer.launchPrice}.`
    : `Your submission landed safely. It will be reviewed ${when}.`;
  const offerBlock = args.offer ? launchBlock(args.toolName, args.offer, "Launching soon? Go live today.") : "";

  const html = shell({
    preheader,
    content: `
      <tr><td style="padding:8px 32px 0;">
        <h1 style="margin:24px 0 8px;font-size:24px;line-height:1.25;letter-spacing:-0.022em;color:${INK_900};font-weight:600;">
          Thanks, ${escapeHtml(args.contactName)}. We've got it.
        </h1>
        <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:${INK_700};">
          Your submission for <strong style="color:${INK_900};">${escapeHtml(args.toolName)}</strong> landed safely in our free review queue. Free reviews take ${when}, and we list the tools that pass our editorial review.
        </p>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:${INK_700};">
          If it's approved, we'll email you a link to your listing as soon as it's published.
        </p>
      </td></tr>

      <tr><td style="padding:0 32px 8px;">
        <div style="border:1px solid ${INK_300};border-radius:14px;background:${INK_50};padding:18px 20px;">
          <p style="margin:0 0 4px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${INK_500};">What we received</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-top:6px;font-size:14px;color:${INK_700};">
            <tr><td style="padding:6px 0;color:${INK_500};width:120px;">Tool</td><td style="padding:6px 0;color:${INK_900};font-weight:500;">${escapeHtml(args.toolName)}</td></tr>
            <tr><td style="padding:6px 0;color:${INK_500};">Website</td><td style="padding:6px 0;"><a href="${escapeAttr(args.websiteUrl)}" style="color:${KIWI_DARK};text-decoration:none;">${escapeHtml(args.websiteUrl)}</a></td></tr>
            <tr><td style="padding:6px 0;color:${INK_500};">Category</td><td style="padding:6px 0;color:${INK_900};">${escapeHtml(args.categoryName)}</td></tr>
          </table>
        </div>
      </td></tr>
${offerBlock}
      <tr><td style="padding:18px 32px 24px;">
        <p style="margin:0 0 6px;font-size:14px;color:${INK_700};line-height:1.6;">
          While you wait, you can <a href="${SITE.url}/tools" style="color:${KIWI_DARK};text-decoration:none;">browse the directory</a> to see how other listings look.
        </p>
      </td></tr>
    `,
  });

  const text = `Thanks, ${args.contactName}.

We've received your submission for ${args.toolName}. Free reviews take ${when}, and we list the tools that pass our editorial review. If it's approved, we'll email you as soon as it's published.
${args.offer ? `\n${launchText(args.offer)}\n` : ""}
What we received:
  Tool:     ${args.toolName}
  Website:  ${args.websiteUrl}
  Category: ${args.categoryName}

Browse the directory while you wait: ${SITE.url}/tools

The AI BirdView team`;

  return { subject, html, text };
}

/** The paid ways to skip the free queue, as links. */
export type PaidOffer = {
  launchUrl: string;
  launchPrice: string;
  /** Days of Spotlight that come with a Launch. */
  launchDays: number;
  fastUrl: string;
  fastPrice: string;
  fastHours: number;
};

function launchBlock(toolName: string, offer: PaidOffer, heading: string) {
  const tool = escapeHtml(toolName);
  return `
      <tr><td style="padding:0 32px 8px;">
        <div style="border:1px solid ${KIWI_DARK};border-radius:14px;background:#f3faec;padding:18px 20px;">
          <p style="margin:0 0 6px;font-size:15px;font-weight:600;color:${INK_900};">${escapeHtml(heading)}</p>
          <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:${INK_700};">
            Launch ${tool} for ${escapeHtml(offer.launchPrice)}: we review it today and publish it within ${offer.fastHours} hours, then it spends ${offer.launchDays} days in Spotlight, on our homepage, at the top of its category and next to similar tools. You also get the views and clicks it brings. If we can't list it, you get a full refund.
          </p>
          <a href="${escapeAttr(offer.launchUrl)}" style="display:inline-block;background:${INK_900};color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;padding:11px 20px;border-radius:999px;">Launch it for ${escapeHtml(offer.launchPrice)} →</a>
          <p style="margin:12px 0 0;font-size:13px;line-height:1.5;color:${INK_500};">
            Only need it listed sooner? <a href="${escapeAttr(offer.fastUrl)}" style="color:${KIWI_DARK};text-decoration:none;">Same-day review for ${escapeHtml(offer.fastPrice)}</a>.
          </p>
        </div>
      </td></tr>`;
}

function launchText(offer: PaidOffer) {
  return `Launching soon? Launch it for ${offer.launchPrice}: reviewed today and published within ${offer.fastHours} hours, then ${offer.launchDays} days in Spotlight on our homepage, at the top of its category and next to similar tools. Full refund if we can't list it:
${offer.launchUrl}

Only need it listed sooner? Same-day review for ${offer.fastPrice}:
${offer.fastUrl}`;
}

// -------- Admin notification --------

export function adminNotificationEmail(args: {
  toolName: string;
  tagline: string | null;
  description: string | null;
  websiteUrl: string;
  categorySlug: string;
  pricing: string;
  priceFrom: string | null;
  founded: string | null;
  contactName: string;
  contactEmail: string;
  contactRole: string | null;
  notes: string | null;
  submissionId: string;
  hasLogo: boolean;
  screenshotCount: number;
}) {
  const subject = `New submission: ${args.toolName}`;
  const preheader = `${args.contactName} <${args.contactEmail}> submitted ${args.toolName}. Review in admin.`;
  const reviewUrl = `${SITE.url}/admin/submissions/${args.submissionId}`;

  const html = shell({
    preheader,
    content: `
      <tr><td style="padding:8px 32px 0;">
        <p style="margin:18px 0 6px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${KIWI_DARK};">New submission</p>
        <h1 style="margin:0 0 8px;font-size:26px;line-height:1.2;letter-spacing:-0.022em;color:${INK_900};font-weight:600;">${escapeHtml(args.toolName)}</h1>
        ${args.tagline ? `<p style="margin:0 0 18px;font-size:16px;line-height:1.5;color:${INK_500};">${escapeHtml(args.tagline)}</p>` : ""}
      </td></tr>

      <tr><td style="padding:0 32px 16px;">
        <a href="${reviewUrl}" style="display:inline-block;background:${INK_900};color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;padding:12px 22px;border-radius:999px;">Open in admin →</a>
      </td></tr>

      <tr><td style="padding:0 32px 12px;">
        <div style="border:1px solid ${INK_300};border-radius:14px;background:${INK_50};padding:18px 20px;">
          <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${INK_500};">Submission</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:14px;color:${INK_700};">
            <tr><td style="padding:6px 0;color:${INK_500};width:120px;">Website</td><td style="padding:6px 0;"><a href="${escapeAttr(args.websiteUrl)}" style="color:${KIWI_DARK};text-decoration:none;">${escapeHtml(args.websiteUrl)}</a></td></tr>
            <tr><td style="padding:6px 0;color:${INK_500};">Category</td><td style="padding:6px 0;color:${INK_900};">${escapeHtml(args.categorySlug)}</td></tr>
            <tr><td style="padding:6px 0;color:${INK_500};">Pricing</td><td style="padding:6px 0;color:${INK_900};">${escapeHtml(args.pricing.replace("_"," ").toLowerCase())}${args.priceFrom ? ` · from ${escapeHtml(args.priceFrom)}` : ""}</td></tr>
            ${args.founded ? `<tr><td style="padding:6px 0;color:${INK_500};">Founded</td><td style="padding:6px 0;color:${INK_900};">${escapeHtml(args.founded)}</td></tr>` : ""}
            <tr><td style="padding:6px 0;color:${INK_500};">Logo</td><td style="padding:6px 0;color:${INK_900};">${args.hasLogo ? "Uploaded" : "<span style=\"color:#b91c1c\">Missing</span>"}</td></tr>
            <tr><td style="padding:6px 0;color:${INK_500};">Screenshots</td><td style="padding:6px 0;color:${INK_900};">${args.screenshotCount} attached</td></tr>
          </table>
        </div>
      </td></tr>

      ${args.description ? `<tr><td style="padding:0 32px 12px;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${INK_500};">Description</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:${INK_700};white-space:pre-wrap;">${escapeHtml(args.description)}</p>
      </td></tr>` : ""}

      <tr><td style="padding:0 32px 16px;">
        <div style="border:1px solid ${INK_300};border-radius:14px;background:${INK_50};padding:18px 20px;">
          <p style="margin:0 0 8px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${INK_500};">Submitter</p>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size:14px;color:${INK_700};">
            <tr><td style="padding:6px 0;color:${INK_500};width:120px;">Name</td><td style="padding:6px 0;color:${INK_900};">${escapeHtml(args.contactName)}</td></tr>
            <tr><td style="padding:6px 0;color:${INK_500};">Email</td><td style="padding:6px 0;"><a href="mailto:${escapeAttr(args.contactEmail)}" style="color:${KIWI_DARK};text-decoration:none;">${escapeHtml(args.contactEmail)}</a></td></tr>
            ${args.contactRole ? `<tr><td style="padding:6px 0;color:${INK_500};">Role</td><td style="padding:6px 0;color:${INK_900};">${escapeHtml(args.contactRole)}</td></tr>` : ""}
          </table>
        </div>
      </td></tr>

      ${args.notes ? `<tr><td style="padding:0 32px 24px;">
        <p style="margin:0 0 6px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${INK_500};">Submitter notes</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:${INK_700};white-space:pre-wrap;">${escapeHtml(args.notes)}</p>
      </td></tr>` : `<tr><td style="padding:0 32px 16px;"></td></tr>`}
    `,
  });

  const text = `New submission: ${args.toolName}
${args.tagline ?? ""}

Review in admin: ${reviewUrl}

Submission
  Website:     ${args.websiteUrl}
  Category:    ${args.categorySlug}
  Pricing:     ${args.pricing.replace("_", " ").toLowerCase()}${args.priceFrom ? ` (from ${args.priceFrom})` : ""}
  ${args.founded ? `Founded:     ${args.founded}\n  ` : ""}Logo:        ${args.hasLogo ? "Uploaded" : "MISSING"}
  Screenshots: ${args.screenshotCount} attached

${args.description ? `Description\n${args.description}\n\n` : ""}Submitter
  Name:  ${args.contactName}
  Email: ${args.contactEmail}
  ${args.contactRole ? `Role:  ${args.contactRole}\n` : ""}
${args.notes ? `Notes\n${args.notes}\n` : ""}`;

  return { subject, html, text };
}

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
function escapeAttr(s: string) {
  return escapeHtml(s);
}

/**
 * The footer of an offer email: why they got it, the link that stops offers
 * (see src/lib/email-optout.ts) and our postal address. `reason` is HTML.
 */
function offerFooter(reason: string, unsubscribeUrl: string) {
  const address = MAIL_ADDRESS ? `<br />${escapeHtml(`${SITE.name}, ${MAIL_ADDRESS}`)}` : "";
  return `You're getting this because ${reason}. Don't want offers from us? <a href="${escapeAttr(unsubscribeUrl)}" style="color:${KIWI_DARK};text-decoration:underline;">Unsubscribe</a>.${address}`;
}

function offerFooterText(reason: string, unsubscribeUrl: string) {
  const address = MAIL_ADDRESS ? `\n${SITE.name}, ${MAIL_ADDRESS}` : "";
  return `--\nYou're getting this because ${reason}. Don't want offers from us? Unsubscribe: ${unsubscribeUrl}${address}`;
}

// -------- Submitter approval (tool is live) --------

export function submitterApprovedEmail(args: {
  toolName: string;
  contactName: string;
  toolUrl: string;
  /** The "Listed on AI BirdView" badge for the maker's site. */
  badge: { imageUrl: string; html: string };
  /** Checkout links for Spotlight and a sponsored review, when payments are on. */
  promote: { spotlightUrl: string; spotlightPrice: string; spotlightDays: number; reviewUrl: string; reviewPrice: string } | null;
}) {
  const tool = escapeHtml(args.toolName);
  const subject = `${args.toolName} is now live on ${SITE.name}`;
  const preheader = `Your listing has been approved and published. Take a look.`;
  const p = args.promote;

  const promoteBlock = p
    ? `
      <tr><td style="padding:0 32px 8px;">
        <div style="border:1px solid ${KIWI_DARK};border-radius:14px;background:#f3faec;padding:18px 20px;">
          <p style="margin:0 0 10px;font-size:15px;font-weight:600;color:${INK_900};">Want more people to find ${tool}?</p>
          <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:${INK_700};">
            <strong style="color:${INK_900};">Spotlight, ${escapeHtml(p.spotlightPrice)} for ${p.spotlightDays} days.</strong> ${tool} on our homepage, at the top of its category, and as the "Sponsored alternative" on similar tools' pages, marked Sponsored.
          </p>
          <a href="${escapeAttr(p.spotlightUrl)}" style="display:inline-block;margin:4px 0 14px;background:${INK_900};color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;padding:10px 18px;border-radius:999px;">Get Spotlight →</a>
          <p style="margin:0 0 6px;font-size:14px;line-height:1.6;color:${INK_700};">
            <strong style="color:${INK_900};">Sponsored review, ${escapeHtml(p.reviewPrice)}.</strong> A full review written by our editors, published on our blog and linked from your listing. It's labeled sponsored and keeps the cons, which is why readers trust it.
          </p>
          <a href="${escapeAttr(p.reviewUrl)}" style="color:${KIWI_DARK};text-decoration:none;font-size:14px;font-weight:500;">Order a review →</a>
        </div>
      </td></tr>`
    : "";

  const html = shell({
    preheader,
    content: `
      <tr><td style="padding:8px 32px 0;">
        <p style="margin:18px 0 6px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${KIWI_DARK};">Approved</p>
        <h1 style="margin:0 0 8px;font-size:24px;line-height:1.25;letter-spacing:-0.022em;color:${INK_900};font-weight:600;">
          ${tool} is live.
        </h1>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:${INK_700};">
          Good news, ${escapeHtml(args.contactName)}: your submission has been approved and <strong style="color:${INK_900};">${tool}</strong> is now listed in the directory.
        </p>
      </td></tr>

      <tr><td style="padding:0 32px 24px;">
        <a href="${escapeAttr(args.toolUrl)}" style="display:inline-block;background:${INK_900};color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;padding:12px 22px;border-radius:999px;">View your listing →</a>
        <p style="margin:18px 0 0;font-size:14px;line-height:1.6;color:${INK_700};">
          You own this listing. <a href="${SITE.url}/signin" style="color:${KIWI_DARK};text-decoration:none;">Sign in with this email address</a> to update its description, pricing or images, and to see how many people viewed it and clicked through to your site.
        </p>
      </td></tr>

      <tr><td style="padding:0 32px 20px;">
        <div style="border:1px solid ${INK_300};border-radius:14px;background:${INK_50};padding:18px 20px;">
          <p style="margin:0 0 6px;font-size:15px;font-weight:600;color:${INK_900};">Add the badge to your site</p>
          <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:${INK_700};">Show visitors where to find your reviews. Paste this HTML into your site's footer:</p>
          <img src="${escapeAttr(args.badge.imageUrl)}" width="200" height="54" alt="Listed on AI BirdView" style="display:block;margin:0 0 12px;border:0;" />
          <pre style="margin:0;white-space:pre-wrap;word-break:break-all;font-family:Menlo,Consolas,monospace;font-size:12px;line-height:1.5;color:${INK_700};background:#ffffff;border:1px solid ${INK_300};border-radius:10px;padding:10px 12px;">${escapeHtml(args.badge.html)}</pre>
        </div>
      </td></tr>
${promoteBlock}
      <tr><td style="padding:12px 32px 4px;"></td></tr>
    `,
  });

  const text = `Good news, ${args.contactName}: ${args.toolName} has been approved and is now live on ${SITE.name}.

View your listing: ${args.toolUrl}

You own this listing. Sign in with this email address to update it and to see how many people viewed it and clicked through to your site: ${SITE.url}/signin

Add the badge to your site (paste this HTML into your footer):
${args.badge.html}
${
  p
    ? `
Want more people to find ${args.toolName}?
- Spotlight, ${p.spotlightPrice} for ${p.spotlightDays} days: on our homepage, at the top of its category and next to similar tools, marked Sponsored. ${p.spotlightUrl}
- Sponsored review, ${p.reviewPrice}: a full review written by our editors, labeled sponsored and linked from your listing. ${p.reviewUrl}
`
    : ""
}
The ${SITE.name} team`;

  return { subject, html, text };
}

// -------- Email verification code --------

export function verificationCodeEmail(args: { code: string }) {
  const subject = `${args.code} is your ${SITE.name} verification code`;
  const preheader = `Enter this code to verify your email address. It expires in 15 minutes.`;

  const html = shell({
    preheader,
    content: `
      <tr><td style="padding:8px 32px 0;">
        <p style="margin:18px 0 6px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${KIWI_DARK};">Verify your email</p>
        <h1 style="margin:0 0 8px;font-size:24px;line-height:1.25;letter-spacing:-0.022em;color:${INK_900};font-weight:600;">
          Your verification code
        </h1>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:${INK_700};">
          Enter this code on ${SITE.name} to confirm your email address. It expires in 15 minutes.
        </p>
      </td></tr>
      <tr><td style="padding:0 32px 24px;">
        <div style="display:inline-block;border:1px solid ${INK_300};border-radius:14px;background:${INK_50};padding:16px 28px;font-size:32px;font-weight:700;letter-spacing:0.35em;color:${INK_900};">
          ${escapeHtml(args.code)}
        </div>
        <p style="margin:16px 0 0;font-size:13px;line-height:1.5;color:${INK_500};">
          Didn't request this? You can safely ignore this email.
        </p>
      </td></tr>
    `,
  });

  const text = `Your ${SITE.name} verification code: ${args.code}

Enter it on the site to confirm your email address. It expires in 15 minutes.

Didn't request this? You can safely ignore this email.`;

  return { subject, html, text };
}

// -------- Simple notices (payments, claims, edits) --------

function notice(args: { eyebrow: string; title: string; body: string[]; cta?: { label: string; url: string } }) {
  const paragraphs = args.body
    .map((p) => `<p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:${INK_700};">${p}</p>`)
    .join("");
  const cta = args.cta
    ? `<tr><td style="padding:4px 32px 28px;"><a href="${escapeAttr(args.cta.url)}" style="display:inline-block;background:${INK_900};color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;padding:12px 22px;border-radius:999px;">${escapeHtml(args.cta.label)} →</a></td></tr>`
    : "";
  return shell({
    preheader: args.title,
    content: `
      <tr><td style="padding:8px 32px 8px;">
        <p style="margin:18px 0 6px;font-size:11px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:${KIWI_DARK};">${escapeHtml(args.eyebrow)}</p>
        <h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;letter-spacing:-0.022em;color:${INK_900};font-weight:600;">${escapeHtml(args.title)}</h1>
        ${paragraphs}
      </td></tr>
      ${cta}`,
  });
}

function plain(title: string, body: string[], cta?: { label: string; url: string }) {
  const strip = (p: string) => p.replace(/<[^>]+>/g, "");
  return [title, "", ...body.map(strip), ...(cta ? ["", `${cta.label}: ${cta.url}`] : []), "", `The ${SITE.name} team`].join("\n");
}

type PaidFeature = { label: string; days: number; endsAt: Date | null };

const formatDay = (d: Date) => d.toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });

const SPOTLIGHT_WHERE = `on the homepage, at the top of its category, and as the "Sponsored alternative" on similar tools' pages, all marked Sponsored`;

/** Receipt for a submitter's Launch, same-day review or Spotlight, or an owner's Spotlight. */
export function paymentReceivedEmail(args: { toolName: string; fastTrackHours: number | null; feature: PaidFeature | null; toolUrl?: string }) {
  const name = `<strong>${escapeHtml(args.toolName)}</strong>`;
  const launch = args.feature?.label === "Launch";
  const title = launch
    ? `Payment received: ${args.toolName} launches today`
    : args.fastTrackHours
    ? `Payment received: ${args.toolName} goes live today`
    : `Payment received: ${args.toolName} is in Spotlight`;
  const body = [
    ...(args.fastTrackHours
      ? [`Thanks! Your ${launch ? "Launch" : "same-day review"} for ${name} is paid. We'll review it today and publish it within ${args.fastTrackHours} hours.`]
      : []),
    ...(args.feature
      ? [
          args.feature.endsAt
            ? `${name} is in Spotlight for ${args.feature.days} days, until ${formatDay(args.feature.endsAt)}: ${SPOTLIGHT_WHERE}.`
            : `Once it's live, ${name} spends ${args.feature.days} days in Spotlight: ${SPOTLIGHT_WHERE}.`,
        ]
      : []),
    args.toolUrl
      ? `Sign in at ${SITE.url.replace(/^https?:\/\//, "")}/account with this email address to see the views and clicks it gets.`
      : `We'll email you the link as soon as it's live. If we can't list it, we'll refund you in full.`,
  ];
  const cta = args.toolUrl ? { label: "View your listing", url: args.toolUrl } : undefined;
  return { subject: title, html: notice({ eyebrow: "Payment received", title, body, cta }), text: plain(title, body, cta) };
}

export function adminPaymentEmail(args: {
  toolName: string;
  submissionId?: string;
  toolSlug?: string;
  publishBy?: Date | null;
  fastTrack: boolean;
  feature: PaidFeature | null;
  review?: boolean;
  /** A spot in a guide's Sponsored picks. */
  guide?: { title: string; url: string; endsAt: Date };
}) {
  const launch = args.feature?.label === "Launch";
  const bought = [
    args.review && "a sponsored review",
    args.guide && `a Sponsored pick in "${args.guide.title}"`,
    args.fastTrack && !launch && "a same-day review",
    args.feature && (launch ? "a Launch (same-day review and a week of Spotlight)" : `${args.feature.label} for ${args.feature.days} days`),
  ]
    .filter(Boolean)
    .join(" and ");
  const title = `Paid: ${args.toolName}`;
  const body = [
    `${escapeHtml(args.toolName)} paid for ${escapeHtml(bought)}.`,
    ...(args.fastTrack && args.publishBy
      ? [`It publishes automatically at ${args.publishBy.toUTCString()} unless you review it first.`]
      : []),
    ...(args.feature
      ? [args.feature.endsAt ? `In Spotlight until ${args.feature.endsAt.toUTCString()}.` : "Spotlight starts when the tool goes live."]
      : []),
    ...(args.review
      ? [`Write the review, publish it on the blog within 10 business days, then mark the order published on /admin/checkouts. Reply to this email to reach the buyer (for a login or a demo).`]
      : []),
    ...(args.guide
      ? [`It shows in the guide's Sponsored picks until ${args.guide.endsAt.toUTCString()}: ${escapeHtml(args.guide.url)}`]
      : []),
  ];
  const cta = args.review
    ? { label: "Open review orders", url: `${SITE.url}/admin/checkouts#reviews` }
    : args.guide
    ? { label: "Open guide spots", url: `${SITE.url}/admin/checkouts#guide-spots` }
    : args.submissionId
    ? { label: "Review submission", url: `${SITE.url}/admin/submissions/${args.submissionId}` }
    : { label: "Open listing", url: `${SITE.url}/admin/tools/${args.toolSlug}/edit` };
  return { subject: title, html: notice({ eyebrow: "Paid", title, body, cta }), text: plain(title, body, cta) };
}

/** Receipt for a sponsored review. */
export function reviewOrderEmail(args: { toolName: string; businessDays: number }) {
  const name = `<strong>${escapeHtml(args.toolName)}</strong>`;
  const title = `Payment received: your sponsored review of ${args.toolName}`;
  const body = [
    `Thanks! Your sponsored review of ${name} is paid. One of our editors will use the tool and write a full review: what it does, who it's for, pricing, pros and cons, and how it compares with the alternatives.`,
    `We'll publish it on the ${SITE.name} blog within ${args.businessDays} business days, labeled sponsored, link it from your listing, and email you the link. The verdict and the cons are our own.`,
    `If ${name} needs an account or a demo to try properly, we'll email you to ask.`,
  ];
  return { subject: title, html: notice({ eyebrow: "Payment received", title, body }), text: plain(title, body) };
}

const longDay = (d: Date) =>
  d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** Receipt for a spot in a best-of guide's Sponsored picks. */
export function guideSpotPaidEmail(args: {
  toolName: string;
  guide: { title: string; url: string };
  startsAt: Date;
  endsAt: Date;
  /** Bought while a spot in the same guide was still running: this one follows it. */
  extended: boolean;
}) {
  const name = `<strong>${escapeHtml(args.toolName)}</strong>`;
  const guide = `<a href="${escapeAttr(args.guide.url)}" style="color:${KIWI_DARK};">${escapeHtml(args.guide.title)}</a>`;
  const title = args.extended
    ? `Payment received: ${args.toolName} stays in the guide`
    : `Payment received: ${args.toolName} is in the guide`;
  const body = [
    args.extended
      ? `Thanks! ${name}'s spot in the Sponsored picks of ${guide} now runs until ${longDay(args.endsAt)}.`
      : `Thanks! ${name} is now in the Sponsored picks of ${guide} until ${longDay(args.endsAt)}, with its logo, tagline, pricing and a button to your site. It can take a minute to appear.`,
    `Sponsored picks sit right after the guide's comparison table, apart from our ranked list, and are marked Sponsored. Their links carry rel="sponsored", as Google asks for paid links.`,
    `Sign in at ${SITE.url.replace(/^https?:\/\//, "")}/account with this email address to see the views and clicks your listing gets.`,
  ];
  const cta = { label: "See it in the guide", url: `${args.guide.url}#sponsored-picks` };
  return { subject: title, html: notice({ eyebrow: "Payment received", title, body, cta }), text: plain(title, body, cta) };
}

/** The sponsored review a maker paid for is published. */
export function reviewPublishedEmail(args: { toolName: string; postUrl: string }) {
  const title = `Your sponsored review of ${args.toolName} is live`;
  const body = [
    `Our review of <strong>${escapeHtml(args.toolName)}</strong> is published on the ${SITE.name} blog, labeled sponsored and linked from your listing.`,
    `Feel free to share it, quote it or link to it from your own site.`,
  ];
  const cta = { label: "Read the review", url: args.postUrl };
  return { subject: title, html: notice({ eyebrow: "Review published", title, body, cta }), text: plain(title, body, cta) };
}

export function submitterRejectedEmail(args: { toolName: string; reason: string | null; refunded: boolean }) {
  const title = `We couldn't list ${args.toolName}`;
  const body = [
    `Thanks for submitting <strong>${escapeHtml(args.toolName)}</strong>. After review, we weren't able to add it to the directory.`,
    ...(args.reason ? [`Reason: ${escapeHtml(args.reason)}`] : []),
    ...(args.refunded ? [`Your payment has been refunded in full. It can take 5 to 10 days to appear on your statement.`] : []),
  ];
  return { subject: title, html: notice({ eyebrow: "Submission update", title, body }), text: plain(title, body) };
}

/** A submission for a tool that already has a listing: point the submitter at it and how to manage it. */
export function submitterAlreadyListedEmail(args: {
  submittedName: string;
  toolName: string;
  toolSlug: string;
  /** The submitter already owns the listing, so they only need to sign in. */
  alreadyOwner: boolean;
}) {
  const title = `${args.submittedName} is already live on ${SITE.name}`;
  const listingUrl = `${SITE.url}/tools/${args.toolSlug}`;
  const sameName = args.submittedName.trim().toLowerCase() === args.toolName.trim().toLowerCase();
  const body = [
    `Thanks for submitting <strong>${escapeHtml(args.submittedName)}</strong>. Good news: it's approved, and it's already listed in the directory${sameName ? "" : ` as <strong>${escapeHtml(args.toolName)}</strong>`}, so we didn't create a second listing.`,
    `Your listing: <a href="${escapeAttr(listingUrl)}" style="color:${KIWI_DARK};text-decoration:none;">${escapeHtml(listingUrl)}</a>`,
    args.alreadyOwner
      ? `You already manage this listing. Sign in with this email address to update its description, pricing or images.`
      : `Want to update its description, pricing or images? Claim the listing and you can edit it any time.`,
  ];
  const cta = args.alreadyOwner
    ? { label: "Sign in", url: `${SITE.url}/signin` }
    : { label: "Claim your listing", url: `${SITE.url}/claim/${args.toolSlug}` };
  return { subject: title, html: notice({ eyebrow: "Submission update", title, body, cta }), text: plain(title, body, cta) };
}

export function adminClaimEmail(args: { toolName: string; toolSlug: string; email: string; pending: boolean; note?: string | null }) {
  const title = args.pending ? `Claim needs review: ${args.toolName}` : `Listing claimed: ${args.toolName}`;
  const body = [
    `${escapeHtml(args.email)} ${args.pending ? "asked to manage" : "verified an address on the tool's domain and now manages"} <strong>${escapeHtml(args.toolName)}</strong>.`,
    ...(args.note ? [`Their note: ${escapeHtml(args.note)}`] : []),
    args.pending ? "Approve or decline it in the admin." : "If this looks wrong, revoke it in the admin.",
  ];
  const cta = { label: "Open owners", url: `${SITE.url}/admin/edits` };
  return { subject: title, html: notice({ eyebrow: "Owners", title, body, cta }), text: plain(title, body, cta) };
}

export function adminEditEmail(args: { toolName: string; email: string; fields: string[] }) {
  const title = `Listing updated: ${args.toolName}`;
  const body = [
    `${escapeHtml(args.email)} updated ${escapeHtml(args.toolName)}: ${escapeHtml(args.fields.join(", "))}. The changes are live.`,
    "If anything looks wrong, revert it in the admin.",
  ];
  const cta = { label: "Owner edits", url: `${SITE.url}/admin/edits` };
  return { subject: title, html: notice({ eyebrow: "Owners", title, body, cta }), text: plain(title, body, cta) };
}

export function ownerEditDecisionEmail(args: { toolName: string; toolSlug: string; approved: boolean; reverted?: boolean; note?: string | null }) {
  const title = args.approved
    ? `Your changes to ${args.toolName} are live`
    : args.reverted
    ? `Your changes to ${args.toolName} were reverted`
    : `Your changes to ${args.toolName} weren't published`;
  const body = [
    args.approved
      ? `We reviewed and published your update to <strong>${escapeHtml(args.toolName)}</strong>.`
      : args.reverted
      ? `An editor reverted your latest update to <strong>${escapeHtml(args.toolName)}</strong>, so the listing shows its previous details again.`
      : `We reviewed your update to <strong>${escapeHtml(args.toolName)}</strong> but couldn't publish it as submitted.`,
    ...(args.note ? [`Note from the editor: ${escapeHtml(args.note)}`] : []),
  ];
  const cta = { label: "View your listing", url: `${SITE.url}/tools/${args.toolSlug}` };
  return { subject: title, html: notice({ eyebrow: "Listing update", title, body, cta }), text: plain(title, body, cta) };
}

export function ownerClaimApprovedEmail(args: { toolName: string }) {
  const title = `You can now manage ${args.toolName}`;
  const body = [
    `We verified your request. You can now update <strong>${escapeHtml(args.toolName)}</strong>'s description, pricing and images on ${SITE.name}.`,
    `Sign in with this email address to make changes.`,
  ];
  const cta = { label: "Sign in", url: `${SITE.url}/signin` };
  return { subject: title, html: notice({ eyebrow: "Owners", title, body, cta }), text: plain(title, body, cta) };
}

// -------- Day-7 same-day review reminder --------

export function fastTrackReminderEmail(args: {
  toolName: string;
  contactName: string;
  /** When the free review is due, e.g. "December 19". */
  dueBy: string;
  offer: PaidOffer;
  /** The link that stops offer emails to this address. */
  unsubscribeUrl?: string;
}) {
  const tool = escapeHtml(args.toolName);
  const subject = `${args.toolName} is still in the free queue`;
  const reason = `you submitted ${args.toolName} to ${SITE.name}`;
  const preheader = `Free reviews can take until ${args.dueBy}. Launch it today for ${args.offer.launchPrice}, with a full refund if we can't list it.`;

  const html = shell({
    preheader,
    content: `
      <tr><td style="padding:8px 32px 0;">
        <h1 style="margin:24px 0 8px;font-size:24px;line-height:1.25;letter-spacing:-0.022em;color:${INK_900};font-weight:600;">
          ${tool} is still in the free queue.
        </h1>
        <p style="margin:0 0 12px;font-size:15px;line-height:1.6;color:${INK_700};">
          Hi ${escapeHtml(args.contactName)}, a week ago you submitted <strong style="color:${INK_900};">${tool}</strong>. It's waiting in our free review queue, and free reviews can take until <strong style="color:${INK_900};">${escapeHtml(args.dueBy)}</strong>.
        </p>
      </td></tr>
${launchBlock(args.toolName, args.offer, "Want it live sooner?")}
      <tr><td style="padding:18px 32px 24px;">
        <p style="margin:0;font-size:14px;color:${INK_700};line-height:1.6;">
          Happy to wait? There's nothing to do: we'll email you once ${tool} has been reviewed. This is the only reminder we'll send about it.
        </p>
      </td></tr>
    `,
    footer: args.unsubscribeUrl ? offerFooter(escapeHtml(reason), args.unsubscribeUrl) : undefined,
  });

  const text = `Hi ${args.contactName},

A week ago you submitted ${args.toolName}. It's waiting in our free review queue, and free reviews can take until ${args.dueBy}.

${launchText(args.offer)}

Happy to wait? There's nothing to do: we'll email you once it has been reviewed. This is the only reminder we'll send about it.

The AI BirdView team${args.unsubscribeUrl ? `\n\n${offerFooterText(reason, args.unsubscribeUrl)}` : ""}`;

  return { subject, html, text };
}

// -------- One-time Launch offer --------

/**
 * Sent once to people whose free review is still a week or more away: Launch
 * at a lower price for a limited time. It stands in for their day-7 reminder,
 * so nobody gets both.
 */
export function launchIntroOfferEmail(args: {
  toolName: string;
  contactName: string;
  /** When the free review is due, e.g. "December 19". */
  dueBy: string;
  /** Last day of the lower price, e.g. "December 20". */
  endsOn: string;
  /** The lower price, e.g. "$19". */
  introPrice: string;
  /** Checkout links. launchUrl charges the lower price; launchPrice is the regular one. */
  offer: PaidOffer;
  /** The link that stops offer emails to this address. */
  unsubscribeUrl: string;
}) {
  const tool = escapeHtml(args.toolName);
  const o = args.offer;
  const subject = `${args.toolName} can go live today`;
  const reason = `you submitted ${args.toolName} to ${SITE.name}`;
  const preheader = `Launch it for ${args.introPrice} instead of ${o.launchPrice} until ${args.endsOn}. Full refund if we can't list it.`;

  const html = shell({
    preheader,
    content: `
      <tr><td style="padding:8px 32px 0;">
        <h1 style="margin:24px 0 8px;font-size:24px;line-height:1.25;letter-spacing:-0.022em;color:${INK_900};font-weight:600;">
          Want ${tool} live today?
        </h1>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:${INK_700};">
          Hi ${escapeHtml(args.contactName)}, <strong style="color:${INK_900};">${tool}</strong> is in our free review queue, and free reviews can take until <strong style="color:${INK_900};">${escapeHtml(args.dueBy)}</strong>. If you'd rather not wait, you can launch it for less until ${escapeHtml(args.endsOn)}.
        </p>
      </td></tr>

      <tr><td style="padding:0 32px 8px;">
        <div style="border:1px solid ${KIWI_DARK};border-radius:14px;background:#f3faec;padding:18px 20px;">
          <p style="margin:0 0 6px;font-size:15px;font-weight:600;color:${INK_900};">
            Launch for ${escapeHtml(args.introPrice)} <span style="font-weight:400;color:${INK_500};text-decoration:line-through;">${escapeHtml(o.launchPrice)}</span>, until ${escapeHtml(args.endsOn)}
          </p>
          <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:${INK_700};">
            We review ${tool} today and publish it within ${o.fastHours} hours. Then it spends ${o.launchDays} days in Spotlight: on our homepage, at the top of its category and next to similar tools, marked Sponsored. You'll see how many people view it and click through to your site. If we can't list it, you get a full refund.
          </p>
          <a href="${escapeAttr(o.launchUrl)}" style="display:inline-block;background:${INK_900};color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;padding:11px 20px;border-radius:999px;">Launch it for ${escapeHtml(args.introPrice)} →</a>
          <p style="margin:12px 0 0;font-size:13px;line-height:1.5;color:${INK_500};">
            Only need it listed sooner? <a href="${escapeAttr(o.fastUrl)}" style="color:${KIWI_DARK};text-decoration:none;">Same-day review for ${escapeHtml(o.fastPrice)}</a>.
          </p>
        </div>
      </td></tr>

      <tr><td style="padding:18px 32px 24px;">
        <p style="margin:0;font-size:14px;color:${INK_700};line-height:1.6;">
          Happy to wait? There's nothing to do: we'll email you once ${tool} has been reviewed. This is the only reminder we'll send about it.
        </p>
      </td></tr>
    `,
    footer: offerFooter(escapeHtml(reason), args.unsubscribeUrl),
  });

  const text = `Hi ${args.contactName},

${args.toolName} is in our free review queue, and free reviews can take until ${args.dueBy}. If you'd rather not wait, you can launch it for less until ${args.endsOn}.

Launch for ${args.introPrice} (normally ${o.launchPrice}): we review it today and publish it within ${o.fastHours} hours, then it spends ${o.launchDays} days in Spotlight on our homepage, at the top of its category and next to similar tools, marked Sponsored. Full refund if we can't list it:
${o.launchUrl}

Only need it listed sooner? Same-day review for ${o.fastPrice}:
${o.fastUrl}

Happy to wait? There's nothing to do: we'll email you once it has been reviewed. This is the only reminder we'll send about it.

The ${SITE.name} team

${offerFooterText(reason, args.unsubscribeUrl)}`;

  return { subject, html, text };
}

// -------- Guide spot offer --------

/**
 * Offers a listed tool's maker a spot in the Sponsored picks of the best-of
 * guide that fits it best. Sent once per tool, by scripts/send-guide-offers.ts.
 */
export function guideSpotOfferEmail(args: {
  toolName: string;
  contactName: string | null;
  guide: {
    /** Short name for the subject, e.g. "Best AI Writing Tools". */
    name: string;
    title: string;
    url: string;
    /** Tools the guide ranks, best known first, and how many it ranks in all. */
    ranks: string[];
    rankedCount: number;
    openSpots: number;
  };
  price: string;
  /** "a year" or "30 days". */
  period: string;
  perGuide: number;
  checkoutUrl: string;
  /** The owner's page, to pick a different guide. */
  accountUrl: string;
  /** The link that stops offer emails to this address. */
  unsubscribeUrl: string;
}) {
  const tool = escapeHtml(args.toolName);
  const g = args.guide;
  const named = g.ranks.slice(0, 3);
  const more = g.rankedCount - named.length;
  const ranks = `${named.join(", ")}${more > 0 ? ` and ${more} more` : ""}`;
  const subject = `A spot for ${args.toolName} in ${g.name}`;
  const preheader = `${args.toolName}'s logo and a link to your site in our ${g.name} guide, marked Sponsored. ${args.price} for ${args.period}.`;
  const hi = args.contactName ? `Hi ${escapeHtml(args.contactName)},` : "Hi,";
  const spots =
    g.openSpots >= args.perGuide
      ? `It has room for ${args.perGuide} sponsored picks, and all ${args.perGuide} are open.`
      : `It has room for ${args.perGuide} sponsored picks, and ${g.openSpots} ${g.openSpots === 1 ? "is" : "are"} still open.`;

  const html = shell({
    preheader,
    content: `
      <tr><td style="padding:8px 32px 0;">
        <h1 style="margin:24px 0 12px;font-size:24px;line-height:1.25;letter-spacing:-0.022em;color:${INK_900};font-weight:600;">
          Put ${tool} in front of people comparing tools.
        </h1>
        <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:${INK_700};">
          ${hi} <strong style="color:${INK_900};">${tool}</strong> is listed on AI BirdView. Our guide <a href="${escapeAttr(g.url)}" style="color:${KIWI_DARK};">${escapeHtml(g.title)}</a> compares ${escapeHtml(ranks)}. ${spots}
        </p>
      </td></tr>

      <tr><td style="padding:0 32px 8px;">
        <div style="border:1px solid ${KIWI_DARK};border-radius:14px;background:#f3faec;padding:18px 20px;">
          <p style="margin:0 0 6px;font-size:15px;font-weight:600;color:${INK_900};">
            A Sponsored pick in this guide: ${escapeHtml(args.price)} for ${escapeHtml(args.period)}
          </p>
          <p style="margin:0 0 14px;font-size:14px;line-height:1.6;color:${INK_700};">
            ${tool}'s logo, tagline, pricing and a Visit button to your site, right after the guide's comparison table. It's marked Sponsored, and our ranked list stays as it is.
          </p>
          <a href="${escapeAttr(args.checkoutUrl)}" style="display:inline-block;background:${INK_900};color:#ffffff;text-decoration:none;font-size:14px;font-weight:500;padding:11px 20px;border-radius:999px;">Get the spot for ${escapeHtml(args.price)} →</a>
          <p style="margin:12px 0 0;font-size:13px;line-height:1.5;color:${INK_500};">
            Rather be in a different guide? <a href="${escapeAttr(args.accountUrl)}" style="color:${KIWI_DARK};text-decoration:none;">Pick one for your category in your account</a>.
          </p>
        </div>
      </td></tr>

      <tr><td style="padding:18px 32px 24px;">
        <p style="margin:0;font-size:14px;color:${INK_700};line-height:1.6;">
          This is the only email we'll send you about guide spots.
        </p>
      </td></tr>
    `,
    footer: offerFooter(`${tool} is listed on ${SITE.name}`, args.unsubscribeUrl),
  });

  const text = `${hi}

${args.toolName} is listed on AI BirdView. Our guide "${g.title}" compares ${ranks}. ${spots}
${g.url}

A Sponsored pick in this guide: ${args.price} for ${args.period}. ${args.toolName}'s logo, tagline, pricing and a Visit button to your site, right after the guide's comparison table. It's marked Sponsored, and our ranked list stays as it is.

Get the spot for ${args.price}:
${args.checkoutUrl}

Rather be in a different guide? Pick one for your category in your account:
${args.accountUrl}

This is the only email we'll send you about guide spots.

The ${SITE.name} team

${offerFooterText(`${args.toolName} is listed on ${SITE.name}`, args.unsubscribeUrl)}`;

  return { subject, html, text };
}

// -------- Newsletter --------

export function newsletterConfirmEmail(args: { confirmUrl: string }) {
  const title = "Confirm your subscription";
  const body = [
    `Click the button to start getting the ${SITE.name} weekly email: new AI tools worth a look, price changes and shutdowns, and our latest guides.`,
    `Didn't sign up? Ignore this email and you won't hear from us.`,
  ];
  const cta = { label: "Confirm my subscription", url: args.confirmUrl };
  return { subject: `Confirm your ${SITE.name} subscription`, html: notice({ eyebrow: "Newsletter", title, body, cta }), text: plain(title, body, cta) };
}
