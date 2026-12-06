import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openToolCheckout, toolProduct } from "@/lib/checkout";
import { checkoutSource } from "@/lib/checkout-clicks";
import { buyableGuide } from "@/lib/guides";
import { SITE } from "@/lib/site";

// GET /api/checkout/tool?tool=<id>&product=spotlight|review|guide&src=<source>[&guide=<post slug>]
// Checkout for a listed tool from a link in an email, so the maker doesn't
// have to sign in first. The tool id in the link is only ever emailed to the
// tool's submitter, whose address is filled in for the receipt.
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const product = toolProduct(params.get("product"));
  const tool = await prisma.tool.findUnique({
    where: { id: params.get("tool") ?? "" },
    select: {
      id: true,
      slug: true,
      name: true,
      tagline: true,
      published: true,
      category: { select: { slug: true } },
      submission: { select: { email: true } },
      owners: { where: { status: "ACTIVE" }, select: { email: true }, orderBy: { createdAt: "asc" }, take: 1 },
    },
  });
  if (!tool || !tool.published || !product) return NextResponse.redirect(`${SITE.url}/submit#promote`, 303);

  const back = `${SITE.url}/tools/${tool.slug}`;
  const email = tool.submission?.email ?? tool.owners[0]?.email ?? "";
  if (!email) return NextResponse.redirect(`${SITE.url}/claim/${tool.slug}`, 303);

  // A guide spot needs a guide in the tool's category with room left. If the
  // guide filled up since the email went out, the owner can pick another one.
  let guide: { slug: string; title: string } | undefined;
  if (product === "guide") {
    const option = await buyableGuide({ ...tool, categorySlug: tool.category.slug }, params.get("guide"));
    if (!option) return NextResponse.redirect(`${SITE.url}/account/tools/${tool.slug}?guide=full#guide-spot`, 303);
    guide = { slug: option.slug, title: option.title };
  }

  const url = await openToolCheckout({ tool, product, email, source: checkoutSource(params.get("src")), back, guide });
  return NextResponse.redirect(url ?? back, 303);
}
