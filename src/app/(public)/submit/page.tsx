import Link from "next/link";
import { SubmitForm } from "@/components/SubmitForm";
import { getCategories } from "@/lib/queries";
import { FAST_TRACK_HOURS, FREE_REVIEW_DAYS } from "@/lib/approve-submission";
import { FAST_TRACK_PRICE_CENTS, fastTrackEnabled, formatPrice } from "@/lib/stripe";
import { GUIDE_SPOT, LAUNCH, SPONSORED_REVIEW, SPOTLIGHT } from "@/lib/featured";

export const metadata = {
  title: "Submit a tool | AI BirdView",
  description:
    "Get your AI tool listed in the AI BirdView directory. Free to submit, or launch today with a week in Spotlight.",
  alternates: { canonical: "/submit" },
};

export const revalidate = 60;

export default async function SubmitPage() {
  const categories = (await getCategories()).map((c) => ({ slug: c.slug, name: c.name }));
  const paid = fastTrackEnabled();
  const launchPrice = formatPrice(LAUNCH.cents);
  return (
    <div>
      <section className="relative overflow-hidden border-b border-ink-200">
        <div className="mesh-bg absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-3xl px-5 lg:px-8 pt-16 pb-12 md:pt-24 text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">
            Submit your tool
          </p>
          <h1 className="mt-3 text-balance text-[44px] font-semibold leading-[1.05] tracking-[-0.032em] text-ink-900 md:text-[64px]">
            Put your AI in front of the people who&apos;ll use it.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed text-ink-500">
            Free review usually within {FREE_REVIEW_DAYS} days
            {paid ? <>, or launch today for {launchPrice} with a week in Spotlight</> : null}. We
            list the tools that pass our editorial review and email you a link as soon as yours
            is published.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2 text-[12px]">
            {[
              "Free to submit",
              ...(paid ? [`Launch today for ${launchPrice}`, `Spotlight ${formatPrice(SPOTLIGHT.cents)} a month`] : []),
              "Views and clicks report",
              "Verified badge for makers",
            ].map((b) => (
              <span
                key={b}
                className="rounded-full border border-ink-200 bg-ink-0 px-3 py-1.5 text-ink-700"
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 lg:px-8 py-16">
        <SubmitForm
          categories={categories}
          freeDays={FREE_REVIEW_DAYS}
          packages={
            paid
              ? {
                  fastCents: FAST_TRACK_PRICE_CENTS,
                  fastHours: FAST_TRACK_HOURS,
                  launch: { id: LAUNCH.id, cents: LAUNCH.cents, days: LAUNCH.days },
                }
              : null
          }
        />
      </section>

      {/* What the paid options buy, and why they're worth it */}
      <section id="promote" className="scroll-mt-24 border-y border-ink-200 bg-ink-50/60">
        <div className="mx-auto max-w-5xl px-5 lg:px-8 py-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">For makers</p>
          <h2 className="mt-3 max-w-2xl text-[32px] font-semibold leading-[1.08] tracking-[-0.028em] text-ink-900 md:text-[44px]">
            Get in front of people who are choosing a tool.
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {[
              "Tool pages are where search visitors land: they drew about two thirds of our Google clicks in November 2026.",
              "Listings rank for the tool's own name. In November our pages for Yila AI, Moveframe and EzEnhancer showed on Google's first page for those names.",
              "Every listing's owner can see its page views and the clicks it sends to their site, in their account.",
            ].map((t) => (
              <li key={t} className="rounded-2xl border border-ink-200 bg-ink-0 p-5 text-[14.5px] leading-relaxed text-ink-700">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                name: "Launch",
                price: launchPrice,
                note: "once, with your submission",
                points: [
                  `Reviewed today, live within ${FAST_TRACK_HOURS} hours`,
                  `${LAUNCH.days} days in Spotlight once it's live`,
                  "Full refund if we can't list it",
                ],
                how: "Pick Launch on the form above.",
              },
              {
                name: "Spotlight",
                price: formatPrice(SPOTLIGHT.cents),
                note: `for ${SPOTLIGHT.days} days`,
                points: [
                  "The homepage “Featured this week” grid",
                  "The top of your category page",
                  "The “Sponsored alternative” spot on similar tools’ pages",
                ],
                how: "For listed tools: from your account or the link in your go-live email.",
              },
              {
                name: "Sponsored review",
                price: formatPrice(SPONSORED_REVIEW.cents),
                note: "once",
                points: [
                  "A full review written by our editors",
                  `Published within ${SPONSORED_REVIEW.businessDays} business days, linked from your listing`,
                  "Labeled sponsored, and it keeps the cons",
                ],
                how: "For listed tools: from your account or the link in your go-live email.",
              },
            ].map((p) => (
              <div key={p.name} className="flex flex-col rounded-3xl border border-ink-200 bg-ink-0 p-6">
                <p className="text-[15px] font-semibold text-ink-900">{p.name}</p>
                <p className="mt-2 text-[30px] font-semibold tracking-[-0.02em] text-ink-900">
                  {p.price} <span className="text-[14px] font-normal text-ink-500">{p.note}</span>
                </p>
                <ul className="mt-4 flex-1 space-y-2 text-[14px] leading-snug text-ink-700">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="text-kiwi-600">✓</span> {pt}
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-[12.5px] leading-relaxed text-ink-500">{p.how}</p>
              </div>
            ))}
          </div>
          <div
            id="guide-spots"
            className="mt-5 scroll-mt-24 grid grid-cols-1 gap-5 rounded-3xl border border-ink-200 bg-ink-0 p-6 md:grid-cols-[1fr_1.4fr] md:items-start"
          >
            <div>
              <p className="text-[15px] font-semibold text-ink-900">Sponsored pick in a best-of guide</p>
              <p className="mt-2 text-[30px] font-semibold tracking-[-0.02em] text-ink-900">
                {formatPrice(GUIDE_SPOT.cents)}{" "}
                <span className="text-[14px] font-normal text-ink-500">
                  for {GUIDE_SPOT.days === 365 ? "a year" : `${GUIDE_SPOT.days} days`}
                </span>
              </p>
              <p className="mt-3 text-[12.5px] leading-relaxed text-ink-500">
                For listed tools: pick a guide from your account. Not listed yet? Submit above first.
              </p>
            </div>
            <ul className="space-y-2 text-[14px] leading-snug text-ink-700">
              {[
                "Your logo, tagline, pricing and a Visit button in a guide for your category, such as Best AI Writing Tools or Best AI Video Generators",
                "Right after the guide's comparison table, where readers decide what to try",
                `At most ${GUIDE_SPOT.perGuide} tools per guide, marked Sponsored. Our ranked list and its pros and cons don't change`,
              ].map((pt) => (
                <li key={pt} className="flex gap-2">
                  <span className="text-kiwi-600">✓</span> {pt}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 text-[13.5px] leading-relaxed text-ink-600">
            Every paid spot is marked Sponsored and its links carry rel=&quot;sponsored&quot;.
            Already listed?{" "}
            <Link href="/account" className="font-medium text-kiwi-700 hover:underline">
              Sign in to your account
            </Link>{" "}
            with the email you submitted with, or claim your listing from its page.
          </p>
        </div>
      </section>

      {/* Guidelines */}
      <section
        id="guidelines"
        className="mx-auto max-w-3xl px-5 lg:px-8 py-20"
      >
        <h2 className="text-[28px] font-semibold tracking-[-0.022em] text-ink-900">
          Listing guidelines
        </h2>
        <ol className="mt-6 space-y-4">
          {[
            "Your tool must be live and publicly accessible (no waitlist-only launches).",
            "It must use AI as a core part of the experience, not as a marketing label.",
            "Pricing on your site must match what you tell us here.",
            "We don't list jailbreaks, scrapers of paywalled content, or tools designed to harass.",
            "Paid options buy speed and placement, never a different write-up: sponsored spots are labeled and the pros and cons stay ours.",
          ].map((g, i) => (
            <li
              key={g}
              className="flex gap-4 rounded-2xl border border-ink-200 bg-ink-0 p-5"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-kiwi-100 text-[13px] font-semibold text-kiwi-700">
                {i + 1}
              </span>
              <p className="text-[15px] leading-relaxed text-ink-700">{g}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
