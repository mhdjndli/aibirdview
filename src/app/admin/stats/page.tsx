import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { daysAgo, statsSince } from "@/lib/stats";

export const metadata = { title: "Stats | Admin" };
export const dynamic = "force-dynamic";

// The site's own counts (see src/lib/stats.ts): page views, clicks out to
// tools' sites and elsewhere, and the sites visits came from. Bots and
// signed-in admins aren't counted, and each page counts once per tab session.

const RANGES = [7, 30, 90] as const;
type Range = (typeof RANGES)[number];

function rangeFrom(value: string | string[] | undefined): Range {
  const n = Number(value);
  return RANGES.find((r) => r === n) ?? 30;
}

type Count = { key: string; count: number };

async function top(kind: string, since: Date, take: number): Promise<Count[]> {
  const rows = await prisma.dailyStat.groupBy({
    by: ["key"],
    where: { kind, day: { gte: since } },
    _sum: { count: true },
    orderBy: { _sum: { count: "desc" } },
    take,
  });
  return rows.map((r) => ({ key: r.key, count: r._sum.count ?? 0 }));
}

async function loadStats(days: Range) {
  // Today plus the days before it, in UTC like the counts.
  const since = daysAgo(days - 1);
  const [totals, daily, toolPageViews, pages, outs, refs, exts, byStatus, bySource, confirmed, firstDay] =
    await Promise.all([
      prisma.dailyStat.groupBy({ by: ["kind"], where: { day: { gte: since } }, _sum: { count: true } }),
      prisma.dailyStat.groupBy({
        by: ["day"],
        where: { kind: "view", day: { gte: since } },
        _sum: { count: true },
        orderBy: { day: "asc" },
      }),
      prisma.dailyStat.aggregate({
        where: { kind: "view", key: { startsWith: "/tools/" }, day: { gte: since } },
        _sum: { count: true },
      }),
      top("view", since, 20),
      top("out", since, 20),
      top("ref", since, 15),
      top("ext", since, 15),
      prisma.subscriber.groupBy({ by: ["status"], _count: { _all: true } }),
      prisma.subscriber.groupBy({ by: ["source"], where: { status: "ACTIVE" }, _count: { _all: true } }),
      prisma.subscriber.count({ where: { status: "ACTIVE", confirmedAt: { gte: since } } }),
      statsSince(),
    ]);

  const slugs = outs.map((o) => o.key);
  const [tools, outViews] = await Promise.all([
    prisma.tool.findMany({ where: { slug: { in: slugs } }, select: { slug: true, name: true } }),
    prisma.dailyStat.groupBy({
      by: ["key"],
      where: { kind: "view", day: { gte: since }, key: { in: slugs.map((s) => `/tools/${s}`) } },
      _sum: { count: true },
    }),
  ]);
  const names = new Map(tools.map((t) => [t.slug, t.name]));
  const views = new Map(outViews.map((v) => [v.key.slice("/tools/".length), v._sum.count ?? 0]));

  const perDay = new Map(daily.map((d) => [isoDay(d.day), d._sum.count ?? 0]));
  const series = Array.from({ length: days }, (_, i) => {
    const day = daysAgo(days - 1 - i);
    return { key: isoDay(day), label: dayLabel(day), value: perDay.get(isoDay(day)) ?? 0 };
  });

  const total = (kind: string) => totals.find((t) => t.kind === kind)?._sum.count ?? 0;
  const status = (s: string) => byStatus.find((b) => b.status === s)?._count._all ?? 0;

  return {
    since,
    firstDay,
    series,
    views: total("view"),
    outs: total("out"),
    refs: total("ref"),
    toolPageViews: toolPageViews._sum.count ?? 0,
    pages,
    tools: outs.map((o) => ({ slug: o.key, name: names.get(o.key) ?? o.key, clicks: o.count, views: views.get(o.key) ?? 0 })),
    referrers: refs,
    external: exts,
    newsletter: {
      active: status("ACTIVE"),
      pending: status("PENDING"),
      unsubscribed: status("UNSUBSCRIBED"),
      confirmed,
      sources: bySource
        .map((s) => ({ key: s.source ?? "unknown", count: s._count._all }))
        .sort((a, b) => b.count - a.count),
    },
  };
}

export default async function StatsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const days = rangeFrom((await searchParams).days);
  const data = await loadStats(days).catch((err: Error) => {
    console.error("[stats] Failed to load", err.message);
    return null;
  });

  return (
    <div className="space-y-8">
      <header>
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">Stats</p>
        <h1 className="mt-1.5 text-[28px] font-semibold tracking-[-0.022em] text-ink-900">Traffic and clicks</h1>
        <p className="mt-1 max-w-2xl text-[13.5px] text-ink-500">
          Counted by the site itself, without cookies. Bots and signed-in admins aren&apos;t counted, and
          each page counts once per browser tab. Days are UTC.
          {data?.firstDay && data.firstDay > data.since && (
            <> Counting started {dayLabel(data.firstDay, true)}, so earlier days are empty.</>
          )}
        </p>
      </header>

      <nav className="flex flex-wrap gap-2" aria-label="Date range">
        {RANGES.map((r) => (
          <Link
            key={r}
            href={`/admin/stats?days=${r}`}
            aria-current={r === days ? "page" : undefined}
            className={`rounded-full px-3.5 py-1.5 text-[13px] font-medium ${
              r === days ? "bg-ink-900 text-ink-0" : "border border-ink-200 bg-ink-0 text-ink-700 hover:border-ink-300"
            }`}
          >
            Last {r} days
          </Link>
        ))}
      </nav>

      {!data ? (
        <Empty
          title="Stats aren't set up yet."
          text="The DailyStat table is missing. Run the pending Prisma migration on the database."
        />
      ) : (
        <>
          <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            <Stat
              label="Page views"
              value={compact(data.views)}
              hint={`${compact(Math.round(data.views / days))} a day on average`}
            />
            <Stat
              label="Clicks to tools' sites"
              value={compact(data.outs)}
              hint={
                data.toolPageViews
                  ? `${percent(data.outs, data.toolPageViews)} of ${compact(data.toolPageViews)} tool page views`
                  : "No tool page views yet"
              }
              accent={data.outs > 0}
            />
            <Stat
              label="Arrivals from other sites"
              value={compact(data.refs)}
              hint={data.referrers[0] ? `Most from ${data.referrers[0].key}` : "None counted yet"}
            />
            <Stat
              label="Newsletter subscribers"
              value={compact(data.newsletter.active)}
              hint={`${data.newsletter.confirmed} new in ${days} days · ${data.newsletter.pending} unconfirmed`}
            />
          </section>

          <DailyViews series={data.series} />

          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <TopTable
              title="Clicks to tools' sites"
              hint="Clicks on a tool's Visit or Open buttons and links. Rate is clicks per view of the tool's page."
              head={["Tool", "Clicks", "Page views", "Rate"]}
              empty="No clicks to tools' sites yet."
              rows={data.tools.map((t) => ({
                key: t.slug,
                cells: [
                  <Link key="n" href={`/tools/${t.slug}`} className="font-medium text-ink-900 hover:text-kiwi-700">
                    {t.name}
                  </Link>,
                  t.clicks.toLocaleString(),
                  t.views.toLocaleString(),
                  t.views ? percent(t.clicks, t.views) : "–",
                ],
              }))}
            />
            <TopTable
              title="Top pages"
              head={["Page", "Views"]}
              empty="No page views yet."
              rows={data.pages.map((p) => ({
                key: p.key,
                cells: [
                  <Link key="p" href={p.key} className="break-all text-ink-800 hover:text-kiwi-700">
                    {p.key === "/" ? "Homepage" : p.key}
                  </Link>,
                  p.count.toLocaleString(),
                ],
              }))}
            />
            <TopTable
              title="Where visits come from"
              hint="The site a visitor was on before landing here. Visits with no referrer (typed, bookmarked, many apps) aren't listed."
              head={["Site", "Arrivals"]}
              empty="No arrivals from other sites yet."
              rows={data.referrers.map((r) => ({ key: r.key, cells: [r.key, r.count.toLocaleString()] }))}
            />
            <TopTable
              title="Other sites people clicked"
              hint="Links out that aren't a tool's Visit link: sources in guides, tools' sites linked from posts, and so on."
              head={["Site", "Clicks"]}
              empty="No other clicks out yet."
              rows={data.external.map((r) => ({ key: r.key, cells: [r.key, r.count.toLocaleString()] }))}
            />
          </section>

          <section className="rounded-2xl border border-ink-200 bg-ink-0 p-6">
            <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Newsletter</h2>
            <p className="mt-1 text-[12.5px] text-ink-500">
              Subscribers confirm by email before they count as active. All time, not just this range.
            </p>
            <dl className="mt-4 grid grid-cols-3 gap-4 text-[13.5px] sm:max-w-md">
              <div>
                <dt className="text-ink-500">Active</dt>
                <dd className="mt-0.5 text-[20px] font-semibold text-ink-900">{data.newsletter.active.toLocaleString()}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Unconfirmed</dt>
                <dd className="mt-0.5 text-[20px] font-semibold text-ink-900">{data.newsletter.pending.toLocaleString()}</dd>
              </div>
              <div>
                <dt className="text-ink-500">Unsubscribed</dt>
                <dd className="mt-0.5 text-[20px] font-semibold text-ink-900">
                  {data.newsletter.unsubscribed.toLocaleString()}
                </dd>
              </div>
            </dl>
            {data.newsletter.sources.length > 0 && (
              <p className="mt-4 text-[12.5px] text-ink-500">
                Active by signup form:{" "}
                {data.newsletter.sources.map((s) => `${SOURCE_LABELS[s.key] ?? s.key} ${s.count}`).join(" · ")}
              </p>
            )}
          </section>
        </>
      )}
    </div>
  );
}

const SOURCE_LABELS: Record<string, string> = {
  footer: "footer",
  guide: "guides",
  page: "newsletter page",
  submit: "submit form",
};

function isoDay(d: Date) {
  return d.toISOString().slice(0, 10);
}

function dayLabel(d: Date, withYear = false) {
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    ...(withYear && { year: "numeric" }),
    timeZone: "UTC",
  });
}

function compact(n: number) {
  return n >= 10_000
    ? new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 }).format(n)
    : n.toLocaleString("en-US");
}

function percent(part: number, whole: number) {
  const p = (part / whole) * 100;
  return `${p >= 10 || p === 0 ? Math.round(p) : p.toFixed(1)}%`;
}

/** Round axis ticks: steps of 1, 2 or 5 times a power of ten, never below 1. */
function niceScale(max: number) {
  const rough = Math.max(max, 1) / 4;
  const pow = 10 ** Math.floor(Math.log10(rough));
  const step = Math.max(1, [1, 2, 5, 10].map((m) => m * pow).find((s) => s >= rough) ?? 10 * pow);
  const topValue = Math.max(step, Math.ceil(max / step) * step);
  const ticks: number[] = [];
  for (let t = 0; t <= topValue; t += step) ticks.push(t);
  return { top: topValue, ticks };
}

type Day = { key: string; label: string; value: number };

function DailyViews({ series }: { series: Day[] }) {
  const max = Math.max(0, ...series.map((d) => d.value));
  const { top: topValue, ticks } = niceScale(max);
  const peak = series.reduce<Day | null>((best, d) => (d.value > 0 && (!best || d.value >= best.value) ? d : best), null);
  // Label about four days along the axis, always including today.
  const every = Math.max(1, Math.round(series.length / 5));
  const labeled = (i: number) => (series.length - 1 - i) % every === 0;

  return (
    <section className="rounded-2xl border border-ink-200 bg-ink-0 p-6">
      <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">Page views per day</h2>
      <p className="mt-1 text-[12.5px] text-ink-500">
        {peak ? `Busiest day: ${peak.value.toLocaleString()} views on ${peak.label}.` : "No page views counted in this range yet."}
      </p>

      <div className="mt-6 flex">
        <div className="relative h-44 w-12 shrink-0 text-right text-[11px] tabular-nums text-ink-400" aria-hidden>
          {ticks.map((t) => (
            <span key={t} className="absolute right-2 -translate-y-1/2" style={{ bottom: `${(t / topValue) * 100}%` }}>
              {compact(t)}
            </span>
          ))}
        </div>
        <div className="relative h-44 flex-1">
          {ticks.map((t) => (
            <div
              key={t}
              aria-hidden
              className={`absolute inset-x-0 border-t ${t === 0 ? "border-ink-300" : "border-ink-100"}`}
              style={{ bottom: `${(t / topValue) * 100}%` }}
            />
          ))}
          <div className="absolute inset-0 flex items-end gap-[2px]">
            {series.map((d, i) => {
              const align =
                i < 3 ? "left-0" : i > series.length - 4 ? "right-0" : "left-1/2 -translate-x-1/2";
              return (
                <div
                  key={d.key}
                  tabIndex={0}
                  aria-label={`${d.label}: ${d.value.toLocaleString()} views`}
                  className="group relative flex h-full min-w-0 flex-1 items-end justify-center rounded-sm outline-none focus-visible:bg-ink-50 hover:bg-ink-50"
                >
                  <div
                    className="w-full max-w-6 rounded-t-[4px] bg-kiwi-600 group-hover:bg-kiwi-500 group-focus-visible:bg-kiwi-500"
                    style={{ height: `${(d.value / topValue) * 100}%`, minHeight: d.value > 0 ? 2 : 0 }}
                  />
                  <div
                    role="tooltip"
                    className={`pointer-events-none absolute bottom-full z-10 mb-2 hidden whitespace-nowrap rounded-lg bg-ink-900 px-2.5 py-1.5 text-[12px] shadow-lg group-hover:block group-focus-visible:block ${align}`}
                  >
                    <span className="font-semibold text-ink-0">{d.value.toLocaleString()}</span>
                    <span className="text-ink-300"> views · {d.label}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="ml-12 mt-2 flex gap-[2px] text-[11px] text-ink-400" aria-hidden>
        {series.map((d, i) => (
          <div key={d.key} className="relative min-w-0 flex-1">
            {labeled(i) && (
              <span className={`absolute top-0 whitespace-nowrap ${i === series.length - 1 ? "right-0" : "left-1/2 -translate-x-1/2"}`}>
                {d.label}
              </span>
            )}
          </div>
        ))}
      </div>

      <details className="mt-8">
        <summary className="cursor-pointer text-[12.5px] font-medium text-ink-500 hover:text-ink-800">Show as a table</summary>
        <table className="mt-3 w-full max-w-sm text-left text-[13px]">
          <thead className="text-[11.5px] uppercase tracking-wider text-ink-500">
            <tr>
              <th className="py-1.5 pr-4">Day</th>
              <th className="py-1.5 text-right">Views</th>
            </tr>
          </thead>
          <tbody>
            {[...series].reverse().map((d) => (
              <tr key={d.key} className="border-t border-ink-100">
                <td className="py-1.5 pr-4 text-ink-700">{d.label}</td>
                <td className="py-1.5 text-right tabular-nums text-ink-900">{d.value.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </section>
  );
}

function TopTable({
  title,
  hint,
  head,
  rows,
  empty,
}: {
  title: string;
  hint?: string;
  head: string[];
  rows: { key: string; cells: React.ReactNode[] }[];
  empty: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-200 bg-ink-0">
      <div className="px-5 pt-5">
        <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-ink-900">{title}</h2>
        {hint && <p className="mt-1 text-[12px] text-ink-500">{hint}</p>}
      </div>
      {rows.length === 0 ? (
        <p className="px-5 pb-5 pt-3 text-[13px] text-ink-400">{empty}</p>
      ) : (
        <table className="mt-3 w-full text-left text-[13.5px]">
          <thead className="bg-ink-50 text-[11.5px] uppercase tracking-wider text-ink-500">
            <tr>
              {head.map((h, i) => (
                <th key={h} className={`px-5 py-2.5 ${i > 0 ? "text-right" : ""}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key} className="border-t border-ink-100">
                {r.cells.map((c, i) => (
                  <td key={i} className={`px-5 py-2.5 ${i > 0 ? "text-right tabular-nums text-ink-800" : "text-ink-800"}`}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

function Stat({ label, value, hint, accent }: { label: string; value: string; hint?: string; accent?: boolean }) {
  return (
    <div className={`rounded-2xl border p-5 ${accent ? "border-kiwi-300 bg-kiwi-50/40" : "border-ink-200 bg-ink-0"}`}>
      <p className="text-[12px] font-medium text-ink-500">{label}</p>
      <p className="mt-1 text-[28px] font-semibold tracking-[-0.022em] text-ink-900">{value}</p>
      {hint && <p className="mt-1 text-[11.5px] text-ink-400">{hint}</p>}
    </div>
  );
}

function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 p-12 text-center">
      <p className="text-[15px] font-medium text-ink-800">{title}</p>
      <p className="mt-1 text-[13.5px] text-ink-500">{text}</p>
    </div>
  );
}
