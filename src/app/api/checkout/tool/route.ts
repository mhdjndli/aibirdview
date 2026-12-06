import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { openToolCheckout, toolProduct } from "@/lib/checkout";
import { checkoutSource } from "@/lib/checkout-clicks";
import { SITE } from "@/lib/site";

// GET /api/checkout/tool?tool=<id>&product=spotlight|review&src=<source>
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
      published: true,
      submission: { select: { email: true } },
      owners: { where: { status: "ACTIVE" }, select: { email: true }, orderBy: { createdAt: "asc" }, take: 1 },
    },
  });
  if (!tool || !tool.published || !product) return NextResponse.redirect(`${SITE.url}/submit#promote`, 303);

  const back = `${SITE.url}/tools/${tool.slug}`;
  const email = tool.submission?.email ?? tool.owners[0]?.email ?? "";
  if (!email) return NextResponse.redirect(`${SITE.url}/claim/${tool.slug}`, 303);

  const url = await openToolCheckout({ tool, product, email, source: checkoutSource(params.get("src")), back });
  return NextResponse.redirect(url ?? back, 303);
}
