import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { ToolCard } from "@/components/ToolCard";
import { ReviewForm } from "@/components/ReviewForm";
import { OwnerToolBar } from "@/components/OwnerToolBar";
import { JsonLd } from "@/components/JsonLd";
import { MoreContext } from "@/components/MoreContext";
import { getCategoryPeers, getPostsForTool, getSponsoredInCategory, getToolBySlug } from "@/lib/queries";
import { serializeTool, serializeToolCard, type ToolCardData } from "@/lib/serializers";
import { absoluteUrl, outboundUrl } from "@/lib/site";
import { CATEGORY_SEO, pricingSentence, toolDescription, toolTitle } from "@/lib/seo";
import { guidesWithSpot } from "@/lib/guides";
import { faqItems, parseMoreContext } from "@/lib/moreContext";

export const dynamicParams = true;
export const revalidate = 60;

// Tool pages render on first visit and are then cached like static pages
// (ISR). Prerendering all of them at build time meant 1,100+ database
// queries during the build, which failed when the database was slow.
export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const toolRaw = await getToolBySlug(slug);
  if (!toolRaw) return {};
  const tool = serializeTool(toolRaw);
  const seoTitle = toolTitle(tool);
  const seoDescription = toolDescription(tool);

  return {
    title: seoTitle,
    description: seoDescription,
    ...(tool.metaKeywords ? { keywords: tool.metaKeywords } : {}),
    alternates: {
      canonical: `/tools/${tool.slug}`,
    },
    openGraph: {
      title: seoTitle,
      description: seoDescription,
      type: "article",
      url: `/tools/${tool.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: seoDescription,
    },
  };
}

export default async function ToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const toolRaw = await getToolBySlug(slug);
  if (!toolRaw) notFound();
  // A retired listing (shut down, acquired, or removed) still has links and
  // search impressions pointing at it. Send them to the tool's category,
  // where the alternatives are, instead of a dead end.
  if (!toolRaw.published) permanentRedirect(`/categories/${toolRaw.category.slug}`);
  const tool = serializeTool(toolRaw);
  const category = tool.category;
  const picked = tool.alternatives;
  // Fill thin alternative lists from the same category, so every tool page
  // links on to similar tools (and its "alternatives" promise holds).
  const categoryGuides = CATEGORY_SEO[category.slug]?.guides ?? [];
  const [peers, posts, sponsoredPeers] = await Promise.all([
    picked.length < 3
      ? getCategoryPeers(toolRaw.categoryId, [tool.slug, ...picked.map((t) => t.slug)], 6 - picked.length)
      : Promise.resolve([]),
    // Guides the tool has a paid spot in come first.
    guidesWithSpot(toolRaw.id).then((spots) =>
      getPostsForTool({ id: toolRaw.id, slug: tool.slug }, [
        ...spots,
        ...categoryGuides.filter((g) => !spots.includes(g)),
      ]),
    ),
    getSponsoredInCategory(toolRaw.categoryId, tool.slug),
  ]);
  const related: ToolCardData[] = [...picked, ...peers.map(serializeToolCard)];
  const contextBlocks = tool.moreContext ? parseMoreContext(tool.moreContext) : [];
  const faq = faqItems(contextBlocks);
  // A paid Spotlight in the same category, shown beside this tool. With
  // several running, each tool page shows one of them, changing daily.
  const sponsoredPick = sponsoredPeers.length
    ? serializeToolCard(sponsoredPeers[(hashOf(tool.slug) + dayNumber()) % sponsoredPeers.length])
    : null;
  // Paid listings link out with rel="sponsored"; utm_source lets makers see us in their analytics.
  const visitRel = tool.sponsored ? "sponsored noopener" : "noopener";
  const visitHref = outboundUrl(tool.url);

  const offers =
    tool.pricing === "Free"
      ? { "@type": "Offer", price: "0", priceCurrency: "USD" }
      : tool.priceFrom
      ? { "@type": "Offer", price: tool.priceFrom.replace(/[^0-9.]/g, "") || undefined, priceCurrency: "USD" }
      : undefined;

  return (
    <article>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: tool.name,
            description: tool.description,
            applicationCategory: tool.category.name,
            url: tool.url,
            offers,
            // Rating markup comes only from real reader reviews (all of which
            // are shown on the page); the admin-set rating is never sent to Google.
            aggregateRating:
              tool.reviews.length > 0
                ? {
                    "@type": "AggregateRating",
                    ratingValue: (tool.reviews.reduce((sum, r) => sum + r.stars, 0) / tool.reviews.length).toFixed(1),
                    reviewCount: tool.reviews.length,
                    bestRating: "5",
                    worstRating: "1",
                  }
                : undefined,
            review:
              tool.reviews.length > 0
                ? tool.reviews.map((r) => ({
                    "@type": "Review",
                    author: { "@type": "Person", name: r.name },
                    datePublished: r.createdAt.slice(0, 10),
                    reviewBody: r.text ?? undefined,
                    reviewRating: {
                      "@type": "Rating",
                      ratingValue: r.stars,
                      bestRating: "5",
                      worstRating: "1",
                    },
                  }))
                : undefined,
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Directory", item: absoluteUrl("/tools") },
              { "@type": "ListItem", position: 2, name: category.name, item: absoluteUrl(`/categories/${category.slug}`) },
              { "@type": "ListItem", position: 3, name: tool.name, item: absoluteUrl(`/tools/${tool.slug}`) },
            ],
          },
          ...(faq.length > 0
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faq.map((f) => ({
                    "@type": "Question",
                    name: f.q,
                    acceptedAnswer: { "@type": "Answer", text: f.a },
                  })),
                },
              ]
            : []),
        ]}
      />
      <OwnerToolBar slug={tool.slug} />
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0 -z-10 opacity-90"
          style={{
            background: `linear-gradient(180deg, ${tool.swatch[0]}26 0%, transparent 60%)`,
          }}
          aria-hidden
        />
        <div className="mx-auto max-w-5xl px-5 lg:px-8 pt-16 md:pt-20">
          <nav className="text-[13px] text-ink-500" aria-label="Breadcrumb">
            <Link href="/tools" className="hover:text-ink-800">Directory</Link>
            <span className="mx-2 text-ink-300">/</span>
            <Link
              href={`/categories/${category.slug}`}
              className="hover:text-ink-800"
            >
              {category.name}
            </Link>
          </nav>

          <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start">
            {tool.logoMediaId ? (
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-ink-0 shadow-[0_4px_18px_-6px_rgba(0,0,0,0.18)]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/api/media/${tool.logoMediaId}`}
                  alt={`${tool.name} logo`}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl text-[36px] font-semibold text-ink-900 shadow-[0_4px_18px_-6px_rgba(0,0,0,0.18)]"
                style={{
                  background: `linear-gradient(135deg, ${tool.swatch[0]} 0%, ${tool.swatch[1]} 100%)`,
                }}
              >
                {tool.name[0]}
              </div>
            )}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[40px] font-semibold leading-tight tracking-[-0.032em] text-ink-900 md:text-[52px]">
                  {tool.name}
                </h1>
                {tool.verified && (
                  <span
                    title={`The ${tool.name} team verified they run this tool`}
                    className="inline-flex items-center gap-1 rounded-full border border-kiwi-200 bg-kiwi-50 px-2.5 py-1 text-[11px] font-medium text-kiwi-700"
                  >
                    Verified
                  </span>
                )}
                {tool.sponsored && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-kiwi-100 px-2.5 py-1 text-[11px] font-medium text-kiwi-800">
                    Sponsored
                  </span>
                )}
                {tool.trending && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-ink-900 px-2.5 py-1 text-[11px] font-medium text-ink-0">
                    Trending
                  </span>
                )}
              </div>
              <p className="mt-3 max-w-2xl text-[20px] leading-snug text-ink-500">
                {tool.tagline}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={visitHref}
                  target="_blank"
                  rel={visitRel}
                  data-out={tool.slug}
                  className="inline-flex items-center gap-1.5 rounded-full bg-ink-900 px-5 py-2.5 text-[14px] font-medium text-ink-0 transition-transform duration-300 ease-[var(--ease-spring)] hover:scale-[1.02]"
                >
                  Visit {tool.name} →
                </a>
                <span className="inline-flex items-center gap-1 rounded-full border border-ink-200 bg-ink-0 px-3 py-2 text-[13px] text-ink-700">
                  {tool.ratingCount > 0 ? (
                    <>
                      <StarIcon /> {tool.rating.toFixed(1)} ·{" "}
                      {tool.ratingCount.toLocaleString()}{" "}
                      {tool.ratingCount === 1 ? "review" : "reviews"}
                    </>
                  ) : (
                    <>No rating yet</>
                  )}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-ink-200 bg-ink-0 px-3 py-2 text-[13px] text-ink-700">
                  {tool.pricing}
                  {tool.priceFrom && (
                    <span className="text-ink-400">· from {tool.priceFrom}</span>
                  )}
                </span>
              </div>
            </div>
          </div>

          {tool.screenshots.length > 0 ? (
            <div className="mt-12 overflow-hidden rounded-3xl border border-ink-200 bg-ink-50">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/api/media/${tool.screenshots[0]}`}
                alt={`${tool.name} screenshot`}
                className="aspect-[16/8] w-full object-cover"
              />
            </div>
          ) : (
            <div
              className="relative mt-12 aspect-[16/8] overflow-hidden rounded-3xl border border-ink-200"
              style={{
                background: `linear-gradient(135deg, ${tool.swatch[0]} 0%, ${tool.swatch[1]} 100%)`,
              }}
            >
              <div
                className="absolute inset-0 opacity-90 mix-blend-soft-light"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 20% 30%, rgba(255,255,255,0.5), transparent 35%), radial-gradient(circle at 80% 70%, rgba(0,0,0,0.18), transparent 40%)",
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-[14px] uppercase tracking-[0.2em] text-ink-900/55">
                    Product preview
                  </p>
                  <p className="mt-2 text-[28px] font-semibold tracking-[-0.022em] text-ink-900/85 md:text-[40px]">
                    {tool.name}
                  </p>
                </div>
              </div>
            </div>
          )}

          {tool.screenshots.length > 1 && (
            <div className="mt-4 grid grid-cols-2 gap-4">
              {tool.screenshots.slice(1).map((mid) => (
                <div key={mid} className="overflow-hidden rounded-2xl border border-ink-200 bg-ink-50">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`/api/media/${mid}`}
                    alt={`${tool.name} screenshot`}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CONTENT */}
      <section className="mx-auto max-w-5xl px-5 lg:px-8 mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_300px]">
        <div className="min-w-0">
          <h2 className="text-[28px] font-semibold tracking-[-0.022em] text-ink-900">
            What is {tool.name}?
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink-700">
            {tool.longDescription}
          </p>

          {tool.features.length > 0 && (
            <>
              <h3 className="mt-12 text-[22px] font-semibold tracking-[-0.022em] text-ink-900">
                {tool.name} features
              </h3>
              <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {tool.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 rounded-xl border border-ink-200 bg-ink-0 p-4"
                  >
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-kiwi-100 text-kiwi-700">
                      <CheckIcon />
                    </span>
                    <span className="text-[14.5px] leading-snug text-ink-700">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          )}

          {(tool.pros.length > 0 || tool.cons.length > 0) && (
            <>
            <h3 className="mt-12 text-[22px] font-semibold tracking-[-0.022em] text-ink-900">
              {tool.name} pros and cons
            </h3>
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {tool.pros.length > 0 && (
                <div className="rounded-2xl border border-ink-200 bg-ink-0 p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">
                    What we liked
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {tool.pros.map((p) => (
                      <li key={p} className="flex gap-2 text-[14px] text-ink-700">
                        <span className="text-kiwi-600">+</span> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {tool.cons.length > 0 && (
                <div className="rounded-2xl border border-ink-200 bg-ink-0 p-6">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-500">
                    Worth noting
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {tool.cons.map((c) => (
                      <li key={c} className="flex gap-2 text-[14px] text-ink-700">
                        <span className="text-ink-400">·</span> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            </>
          )}

          <h3 className="mt-12 text-[22px] font-semibold tracking-[-0.022em] text-ink-900">
            {tool.name} pricing
          </h3>
          <p className="mt-4 text-[16px] leading-relaxed text-ink-700">
            {pricingSentence(tool.name, tool.pricing, tool.priceFrom)} Prices change, so check{" "}
            <a href={visitHref} target="_blank" rel={visitRel} data-out={tool.slug} className="font-medium text-kiwi-700 hover:underline">
              the official {tool.name} site
            </a>{" "}
            before you buy.
          </p>

          {posts.about.length > 0 && (
            <div className="mt-12">
              <h3 className="text-[22px] font-semibold tracking-[-0.022em] text-ink-900">
                {tool.name} in our guides
              </h3>
              <PostList posts={posts.about} />
            </div>
          )}

          {posts.guides.length > 0 && (
            <div className="mt-12">
              <h3 className="text-[22px] font-semibold tracking-[-0.022em] text-ink-900">
                Guides to {category.name.toLowerCase()} tools
              </h3>
              <PostList posts={posts.guides} />
            </div>
          )}

          {contextBlocks.length > 0 && (
            <div className="mt-16">
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">
                Editor&apos;s notes
              </p>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.022em] text-ink-900">
                More about {tool.name}
              </h2>
              <MoreContext blocks={contextBlocks} links={related} />
            </div>
          )}

          {/* Reader reviews */}
          <div className="mt-16">
            <h3 className="text-[22px] font-semibold tracking-[-0.022em] text-ink-900">
              {tool.name} user reviews
            </h3>
            <p className="mt-1 text-[13px] text-ink-500">
              From people who&apos;ve used {tool.name}. Emails are never shown publicly.
            </p>
            <div className="mt-5">
              <ReviewForm toolSlug={tool.slug} toolName={tool.name} />
            </div>
            {tool.reviews.length > 0 ? (
              <ul className="mt-6 space-y-4">
                {tool.reviews.map((r) => (
                  <li key={r.id} className="rounded-2xl border border-ink-200 bg-ink-0 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[14px] font-semibold text-ink-900">{r.name}</p>
                      <span className="inline-flex items-center gap-1.5">
                        <StarRow n={r.stars} />
                        <span className="text-[12px] text-ink-400">
                          {new Date(r.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                        </span>
                      </span>
                    </div>
                    {r.text && (
                      <p className="mt-2.5 text-[14px] leading-relaxed text-ink-700">{r.text}</p>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-6 text-[14px] text-ink-500">
                No reviews yet. Be the first to share your experience.
              </p>
            )}
          </div>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-ink-200 bg-ink-0 p-6">
            <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-ink-500">
              At a glance
            </p>
            <dl className="mt-4 space-y-3.5 text-[13.5px]">
              <Row label="Category">
                <Link
                  href={`/categories/${category.slug}`}
                  className="text-ink-800 hover:text-kiwi-700"
                >
                  {category.name}
                </Link>
              </Row>
              <Row label="Pricing">
                <span className="text-ink-800">
                  {tool.pricing}
                  {tool.priceFrom && (
                    <span className="text-ink-500"> · from {tool.priceFrom}</span>
                  )}
                </span>
              </Row>
              {tool.founded && <Row label="Founded">{tool.founded}</Row>}
              <Row label="Rating">
                <span className="text-ink-800">
                  {tool.ratingCount > 0 ? `★ ${tool.rating.toFixed(1)} / 5` : "No rating yet"}
                </span>
              </Row>
            </dl>
            {tool.tags.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {tool.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-ink-100 px-2.5 py-1 text-[11px] text-ink-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          <a
            href={visitHref}
            target="_blank"
            rel={visitRel}
            data-out={tool.slug}
            className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-kiwi-500 px-5 py-3 text-[14px] font-medium text-ink-900 hover:bg-kiwi-400"
          >
            Open {tool.name} →
          </a>

          {tool.verified ? (
            <p className="mt-4 text-center text-[12.5px] text-ink-500">
              <span className="text-kiwi-600">✓</span> Verified by the {tool.name} team
            </p>
          ) : (
            <p className="mt-4 text-center text-[12.5px] text-ink-500">
              Is this your tool?{" "}
              <Link href={`/claim/${tool.slug}`} className="font-medium text-kiwi-700 hover:underline">
                Claim this listing
              </Link>
            </p>
          )}

          {sponsoredPick && (
            <div className="mt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink-400">
                Sponsored alternative
              </p>
              <div className="mt-3">
                <ToolCard tool={sponsoredPick} sponsored />
              </div>
            </div>
          )}
        </aside>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-24 pb-16">
          <h2 className="text-[28px] font-semibold tracking-[-0.022em] text-ink-900">
            {tool.name} alternatives
          </h2>
          <p className="mt-2 text-[14px] text-ink-500">
            Similar {category.name.toLowerCase()} tools to compare with {tool.name}.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((t) => (
              <ToolCard key={t.slug} tool={t} sponsored={t.sponsored} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

function hashOf(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function dayNumber() {
  return Math.floor(Date.now() / 86_400_000);
}

function PostList({ posts }: { posts: { slug: string; title: string; excerpt: string; sponsored: boolean }[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {posts.map((p) => (
        <li key={p.slug}>
          <Link href={`/blog/${p.slug}`} className="group block rounded-2xl border border-ink-200 bg-ink-0 p-5 hover:border-kiwi-300">
            {p.sponsored && (
              <span className="mb-1.5 inline-block rounded-full border border-ink-200 px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-ink-500">
                Sponsored review
              </span>
            )}
            <span className="block text-[16px] font-semibold text-ink-900 group-hover:text-kiwi-700">{p.title}</span>
            <span className="mt-1 block text-[14px] leading-relaxed text-ink-500 line-clamp-2">{p.excerpt}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-ink-100 pb-2.5 last:border-none last:pb-0">
      <dt className="text-ink-500">{label}</dt>
      <dd className="text-right">{children}</dd>
    </div>
  );
}


function StarRow({ n }: { n: number }) {
  return (
    <span className="inline-flex" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="13" height="13" viewBox="0 0 12 12" fill={i <= n ? "#f5b400" : "#e5e5ea"}>
          <path d="M6 1.2l1.5 3.04 3.36.49-2.43 2.37.57 3.33L6 8.85 3 10.43l.57-3.33L1.14 4.73l3.36-.49z" />
        </svg>
      ))}
    </span>
  );
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
      <path
        d="M2.5 6.5l2.4 2.4 4.6-5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="#f5b400">
      <path d="M6 1.2l1.5 3.04 3.36.49-2.43 2.37.57 3.33L6 8.85 3 10.43l.57-3.33L1.14 4.73l3.36-.49z" />
    </svg>
  );
}
