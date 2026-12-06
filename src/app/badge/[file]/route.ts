import { prisma } from "@/lib/prisma";

// GET /badge/<slug>.svg: the "Listed on AI BirdView" badge makers put on their
// sites (the go-live email and /account give them the HTML). ?theme=dark for
// dark backgrounds. Cached for a day; it never changes per visitor.

const BIRD =
  "M14.2 31.6c0-7.8 6.3-14.1 14.1-14.1 2.2 0 4.3.5 6.2 1.5l1.1-1.2c.6-.6 1.6-.7 2.3-.1.7.6.8 1.6.2 2.4l-.7.8c2.6 2.5 4.2 6 4.2 9.9 0 1.1-.1 2.1-.4 3.1l6.8-2.3c1.1-.4 2.3.4 2.3 1.6 0 .6-.3 1.1-.8 1.4l-7.5 4.7c-.6 1-1.3 1.9-2.1 2.7l9.3-1.4c1-.2 2 .5 2 1.6 0 .6-.4 1.2-1 1.5l-10.6 4.4a14.05 14.05 0 0 1-7.5 2.2c-7.8 0-14.1-6.3-14.1-14.1z";

function svg(dark: boolean) {
  const bg = dark ? "#1d1d1f" : "#ffffff";
  const border = dark ? "#3a3a3c" : "#d2d2d7";
  const small = dark ? "#a1a1a6" : "#6e6e73";
  const big = dark ? "#f5f5f7" : "#1d1d1f";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="54" viewBox="0 0 200 54" role="img" aria-label="Listed on AI BirdView">
  <title>Listed on AI BirdView</title>
  <rect x="0.5" y="0.5" width="199" height="53" rx="11" fill="${bg}" stroke="${border}"/>
  <g transform="translate(10 7) scale(0.62)"><path fill="#74b25c" d="${BIRD}"/></g>
  <text x="56" y="22" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" font-size="10" font-weight="500" letter-spacing="0.6" fill="${small}">LISTED ON</text>
  <text x="56" y="40" font-family="-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif" font-size="17" font-weight="700" letter-spacing="-0.3" fill="${big}">AI <tspan fill="#5a9440">BirdView</tspan></text>
</svg>`;
}

export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const slug = file.replace(/\.svg$/, "");
  const tool = /^[a-z0-9-]{1,120}$/.test(slug)
    ? await prisma.tool.findUnique({ where: { slug }, select: { published: true } })
    : null;
  if (!tool?.published) return new Response("Not found", { status: 404 });

  const dark = new URL(req.url).searchParams.get("theme") === "dark";
  return new Response(svg(dark), {
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
