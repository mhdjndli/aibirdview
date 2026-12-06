import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getPublishedPosts, pickRelatedPosts } from "@/lib/queries";
import { JsonLd } from "@/components/JsonLd";
import { absoluteUrl, outboundUrl, SITE } from "@/lib/site";
import { prisma } from "@/lib/prisma";
import { NewsletterForm } from "@/components/NewsletterForm";
import { decorateGuide, linkedToolSlugs, sponsoredSlot } from "@/lib/guide-html";
import { guideCategory, guideTools, sponsoredPicks, type SponsoredPick } from "@/lib/guides";
import { GUIDE_SPOT } from "@/lib/featured";

const EDITORIAL_TEAM = `${SITE.name} Editorial Team`;

/** A real person's name, or null for the shared admin account (shown as the editorial team). */
function personName(author: { name: string | null } | null): string | null {
  const name = author?.name?.trim();
  return name && !/^admin$/i.test(name) && !name.includes("@") ? name : null;
}

export const dynamicParams = true;
export const revalidate = 60;

// Posts render on first visit and are then cached (ISR), like tool pages.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.published) return {};

  const seoTitle = post.seoTitle || post.title;
  const seoDescription = post.seoDescription || post.excerpt;

  return {
    title: seoTitle,
    description: seoDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: "article",
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt?.toISOString(),
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post || !post.published) notFound();

  const sellsSpots = guideCategory(post.slug) !== null;
  const [allPosts, reviewedTool, sponsor, tools, picks] = await Promise.all([
    getPublishedPosts(),
    // A "<tool>-review" post sends readers on to the tool's listing.
    post.slug.endsWith("-review")
      ? prisma.tool.findFirst({
          where: { slug: post.slug.replace(/-review$/, ""), published: true },
          select: { slug: true, name: true, tagline: true },
        })
      : Promise.resolve(null),
    // A review a maker paid for (see ReviewOrder) carries a sponsored notice.
    prisma.reviewOrder.findFirst({
      where: { postSlug: post.slug, status: { not: "REFUNDED" } },
      select: { tool: { select: { name: true } } },
    }),
    // Logos and Visit links for the listed tools the post names.
    guideTools(linkedToolSlugs(post.contentHtml)),
    sellsSpots ? sponsoredPicks(post.slug) : Promise.resolve(null),
  ]);
  const guide = decorateGuide(post.contentHtml, tools);
  const contentHtml = sponsor ? sponsoredLinks(guide.html) : guide.html;
  // The sponsored picks sit after the guide's comparison table.
  const slot = picks?.length ? sponsoredSlot(contentHtml) : contentHtml.length;
  const [lead, rest] = [contentHtml.slice(0, slot), contentHtml.slice(slot)];
  const related = pickRelatedPosts(post, allPosts);
  const author = personName(post.author);
  const updated =
    post.publishedAt && post.updatedAt.getTime() - post.publishedAt.getTime() > 24 * 60 * 60 * 1000
      ? post.updatedAt
      : null;

  const ogImageUrl = post.ogMediaId
    ? absoluteUrl(`/api/media/${post.ogMediaId}`)
    : post.thumbnailMediaId
    ? absoluteUrl(`/api/media/${post.thumbnailMediaId}`)
    : undefined;

  return (
    <article>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt?.toISOString(),
            dateModified: post.updatedAt.toISOString(),
            image: ogImageUrl,
            author: author
              ? { "@type": "Person", name: author }
              : { "@type": "Organization", name: EDITORIAL_TEAM, url: absoluteUrl("/about") },
            publisher: {
              "@type": "Organization",
              name: SITE.name,
              logo: { "@type": "ImageObject", url: absoluteUrl("/favicon.svg") },
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": absoluteUrl(`/blog/${post.slug}`),
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Blog", item: absoluteUrl("/blog") },
              ...(post.categories[0]
                ? [
                    {
                      "@type": "ListItem",
                      position: 2,
                      name: post.categories[0].category.name,
                      item: absoluteUrl(`/blog/category/${post.categories[0].category.slug}`),
                    },
                  ]
                : []),
              {
                "@type": "ListItem",
                position: post.categories[0] ? 3 : 2,
                name: post.title,
                item: absoluteUrl(`/blog/${post.slug}`),
              },
            ],
          },
          // The tools a best-of guide ranks, in its order.
          ...(guide.entries.length >= 3
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "ItemList",
                  name: post.title,
                  itemListOrder: "https://schema.org/ItemListOrderAscending",
                  numberOfItems: guide.entries.length,
                  itemListElement: guide.entries.map((t, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: t.name,
                    url: absoluteUrl(`/tools/${t.slug}`),
                  })),
                },
              ]
            : []),
        ]}
      />
      <section className="relative overflow-hidden border-b border-ink-200">
        <div className="mesh-bg absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-3xl px-5 lg:px-8 pt-16 pb-12 md:pt-20">
          <nav className="text-[13px] text-ink-500" aria-label="Breadcrumb">
            <Link href="/blog" className="hover:text-ink-800">Blog</Link>
            {post.categories[0] && (
              <>
                <span className="mx-2 text-ink-300">/</span>
                <Link
                  href={`/blog/category/${post.categories[0].category.slug}`}
                  className="hover:text-ink-800"
                >
                  {post.categories[0].category.name}
                </Link>
              </>
            )}
          </nav>

          <h1 className="mt-6 text-balance text-[40px] font-semibold leading-[1.06] tracking-[-0.032em] text-ink-900 md:text-[56px]">
            {post.title}
          </h1>
          <p className="mt-5 text-[18px] leading-relaxed text-ink-500">{post.excerpt}</p>
          {sponsor && (
            <p className="mt-6 rounded-xl border border-kiwi-200 bg-kiwi-50 px-4 py-3 text-[14px] leading-relaxed text-kiwi-900">
              <strong>Sponsored review.</strong> {sponsor.tool.name}{" "}paid for this review. We wrote it, the
              verdict and the cons are our own, and the maker didn&apos;t approve it before publishing.
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3 text-[13px] text-ink-500">
            {author ? (
              <span>{author}</span>
            ) : (
              <Link href="/about" className="hover:text-ink-800">{EDITORIAL_TEAM}</Link>
            )}
            {post.publishedAt && (
              <>
                <span className="text-ink-300">·</span>
                <time dateTime={post.publishedAt.toISOString()}>
                  {post.publishedAt.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                </time>
              </>
            )}
            {updated && (
              <>
                <span className="text-ink-300">·</span>
                <span>
                  Updated{" "}
                  <time dateTime={updated.toISOString()}>
                    {updated.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </time>
                </span>
              </>
            )}
            <span className="text-ink-300">·</span>
            <span>{post.readingMinutes} min read</span>
          </div>
        </div>
      </section>

      {post.thumbnailMediaId && (
        <div className="mx-auto -mt-2 max-w-4xl px-5 lg:px-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/api/media/${post.thumbnailMediaId}`}
            alt={post.title}
            className="aspect-[16/8] w-full rounded-3xl border border-ink-200 object-cover"
          />
        </div>
      )}

      <div className="mx-auto max-w-3xl px-5 lg:px-8 py-12 md:py-16">
        <div
          className="prose prose-ink max-w-none"
          // contentHtml is generated from Tiptap on the admin side and stored sanitized
          dangerouslySetInnerHTML={{ __html: lead }}
        />
        {picks && picks.length > 0 && <SponsoredPicks picks={picks} />}
        {rest && <div className="prose prose-ink max-w-none" dangerouslySetInnerHTML={{ __html: rest }} />}
        {picks && picks.length < GUIDE_SPOT.perGuide && (
          <p className="mt-12 border-t border-ink-200 pt-5 text-[13px] leading-relaxed text-ink-500">
            {`Make a tool for this list? Up to ${GUIDE_SPOT.perGuide} listed tools can take a spot in this guide's Sponsored picks. `}
            <Link href="/submit#guide-spots" className="font-medium text-ink-700 underline underline-offset-2 hover:text-ink-900">
              How it works
            </Link>
            . Paid spots are labeled and don&apos;t change our ranking.
          </p>
        )}
        {reviewedTool && (
          <Link
            href={`/tools/${reviewedTool.slug}`}
            className="group mt-12 block rounded-2xl border border-kiwi-200 bg-kiwi-50 p-6 hover:border-kiwi-300"
          >
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">In the directory</span>
            <span className="mt-2 block text-[20px] font-semibold text-ink-900 group-hover:text-kiwi-700">
              {reviewedTool.name}: pricing, features and alternatives →
            </span>
            <span className="mt-1 block text-[14px] leading-relaxed text-ink-600">{reviewedTool.tagline}</span>
          </Link>
        )}
        <div className="mt-12">
          <NewsletterForm source="guide" variant="card" />
        </div>
      </div>

      {related.length > 0 && (
        <section className="border-t border-ink-200 bg-ink-50/50">
          <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 md:py-20">
            <h2 className="text-[24px] font-semibold tracking-[-0.022em] text-ink-900 md:text-[28px]">
              Keep reading
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/blog/${r.slug}`}
                  className="group block overflow-hidden rounded-2xl border border-ink-200 bg-ink-0 transition-all duration-500 ease-[var(--ease-spring)] hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-12px_rgba(0,0,0,0.12)]"
                >
                  <div className="aspect-[16/10] bg-kiwi-100">
                    {r.thumbnailMediaId && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/api/media/${r.thumbnailMediaId}`} alt="" className="h-full w-full object-cover" />
                    )}
                  </div>
                  <div className="p-5">
                    <p className="text-[11.5px] text-ink-500">{r.readingMinutes} min read</p>
                    <h3 className="mt-1.5 text-[16px] font-semibold tracking-[-0.022em] text-ink-900 line-clamp-2">{r.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}

/**
 * Paid spots in a best-of guide (see GuideSpot). They sit apart from the
 * ranked list, marked Sponsored, and their links carry rel="sponsored".
 */
function SponsoredPicks({ picks }: { picks: SponsoredPick[] }) {
  return (
    <aside aria-labelledby="sponsored-picks" className="my-10 rounded-2xl border border-ink-200 bg-ink-50/70 p-4 md:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-1">
        <h2 id="sponsored-picks" className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-500">
          Sponsored picks
        </h2>
        <p className="text-[12.5px] text-ink-500">Paid placements, not part of our ranking</p>
      </div>
      <ul className="mt-3 space-y-3">
        {picks.map((p) => (
          <li key={p.slug} className="flex gap-4 rounded-xl border border-ink-200 bg-ink-0 p-4">
            {p.logoMediaId ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={`/api/media/${p.logoMediaId}`}
                alt=""
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 shrink-0 rounded-xl border border-ink-200 bg-ink-0 object-contain"
              />
            ) : (
              <span
                aria-hidden
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-kiwi-100 text-[18px] font-semibold text-kiwi-800"
              >
                {p.name.charAt(0)}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Link href={`/tools/${p.slug}`} className="text-[16.5px] font-semibold tracking-[-0.01em] text-ink-900 hover:text-kiwi-700">
                  {p.name}
                </Link>
                <span className="rounded-full border border-ink-200 px-2 py-0.5 text-[11px] font-medium text-ink-500">
                  Sponsored
                </span>
              </p>
              <p className="mt-1 text-[14.5px] leading-snug text-ink-600">{p.tagline}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-[13px]">
                <a
                  href={outboundUrl(p.url)}
                  target="_blank"
                  rel="sponsored noopener"
                  data-out={p.slug}
                  className="rounded-full bg-ink-900 px-4 py-1.5 font-medium text-ink-0 hover:bg-ink-800"
                >
                  Visit {p.name} ↗
                </a>
                <Link href={`/tools/${p.slug}`} className="font-medium text-kiwi-700 hover:underline">
                  Pricing, pros and cons
                </Link>
                <span className="text-ink-500">
                  {p.pricing}
                  {p.priceFrom ? ` · from ${p.priceFrom}` : ""}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/** In a sponsored post, links to other sites carry rel="sponsored", as Google asks for paid links. */
function sponsoredLinks(html: string) {
  const own = new URL(SITE.url).hostname.replace(/^www\./, "");
  return html.replace(/<a\b([^>]*)>/gi, (tag, attrs: string) => {
    const href = /\shref="(https?:\/\/[^"]+)"/i.exec(attrs)?.[1];
    if (!href) return tag;
    let host = "";
    try {
      host = new URL(href).hostname.replace(/^www\./, "");
    } catch {
      return tag;
    }
    if (host === own || host.endsWith(`.${own}`)) return tag;
    return `<a${attrs.replace(/\srel="[^"]*"/i, "")} rel="sponsored noopener">`;
  });
}
