"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/email";
import { reviewPublishedEmail } from "@/lib/emails/submission-emails";
import { SITE } from "@/lib/site";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
}

/** "my-post", "/blog/my-post" or a full post URL, as a slug. */
function postSlugFrom(input: string) {
  return input
    .trim()
    .replace(/^https?:\/\/[^/]+/i, "")
    .replace(/^\/?(blog\/)?/, "")
    .replace(/[/?#].*$/, "")
    .toLowerCase();
}

function backToReviews(result: string): never {
  redirect(`/admin/checkouts?review=${result}#reviews`);
}

/**
 * Links a paid sponsored review to the blog post written for it: the post gets
 * its sponsored notice, the tool page lists it, and the buyer is emailed the link.
 */
export async function markReviewPublished(orderId: string, formData: FormData) {
  await requireAdmin();
  const slug = postSlugFrom(String(formData.get("postSlug") ?? ""));
  if (!slug) backToReviews("missing");

  const [order, post] = await Promise.all([
    prisma.reviewOrder.findUnique({ where: { id: orderId }, include: { tool: { select: { name: true, slug: true } } } }),
    prisma.blogPost.findUnique({ where: { slug }, select: { slug: true, published: true } }),
  ]);
  if (!order || order.status === "REFUNDED") backToReviews("gone");
  if (!post) backToReviews("nopost");
  if (!post.published) backToReviews("draft");

  const first = order.status !== "PUBLISHED";
  await prisma.reviewOrder.update({
    where: { id: order.id },
    data: { status: "PUBLISHED", postSlug: post.slug, publishedAt: order.publishedAt ?? new Date() },
  });
  if (order.postSlug && order.postSlug !== post.slug) revalidatePath(`/blog/${order.postSlug}`);
  revalidatePath(`/blog/${post.slug}`);
  revalidatePath(`/tools/${order.tool.slug}`);
  revalidatePath("/admin/checkouts");

  if (first) {
    const mail = reviewPublishedEmail({ toolName: order.tool.name, postUrl: `${SITE.url}/blog/${post.slug}` });
    await sendEmail({ to: order.email, ...mail, tags: [{ name: "type", value: "review_published" }] });
  }
  backToReviews("published");
}

/** After refunding in Stripe: the post loses its sponsored notice and its place on the tool page. */
export async function markReviewRefunded(orderId: string) {
  await requireAdmin();
  const order = await prisma.reviewOrder.update({
    where: { id: orderId },
    data: { status: "REFUNDED", refundedAt: new Date() },
    include: { tool: { select: { slug: true } } },
  });
  if (order.postSlug) revalidatePath(`/blog/${order.postSlug}`);
  revalidatePath(`/tools/${order.tool.slug}`);
  revalidatePath("/admin/checkouts");
  backToReviews("refunded");
}

function backToSpots(result: string): never {
  redirect(`/admin/checkouts?spot=${result}#guide-spots`);
}

async function revalidateSpot(spot: { postSlug: string; tool: { slug: string } }) {
  revalidatePath(`/blog/${spot.postSlug}`);
  revalidatePath(`/tools/${spot.tool.slug}`);
  revalidatePath("/admin/checkouts");
}

/** Takes a tool out of a guide's Sponsored picks now (it stops showing within a minute). */
export async function endGuideSpot(spotId: string) {
  await requireAdmin();
  const now = new Date();
  const spot = await prisma.guideSpot.findUnique({ where: { id: spotId }, include: { tool: { select: { slug: true } } } });
  if (!spot || spot.endsAt <= now) backToSpots("gone");
  await prisma.guideSpot.update({
    where: { id: spot.id },
    // A spot that hadn't started yet is cancelled: it starts and ends now.
    data: { endsAt: now, ...(spot.startsAt > now && { startsAt: now }) },
  });
  await revalidateSpot(spot);
  backToSpots("ended");
}

/** After refunding in Stripe: the spot stops showing and stops counting toward the guide's limit. */
export async function markGuideSpotRefunded(spotId: string) {
  await requireAdmin();
  const spot = await prisma.guideSpot.findUnique({ where: { id: spotId }, include: { tool: { select: { slug: true } } } });
  if (!spot || spot.refundedAt) backToSpots("gone");
  await prisma.guideSpot.update({ where: { id: spot.id }, data: { refundedAt: new Date() } });
  await revalidateSpot(spot);
  backToSpots("refunded");
}
