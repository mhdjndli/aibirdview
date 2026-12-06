import Link from "next/link";

export const metadata = {
  title: "About | AI BirdView",
  description:
    "AI BirdView is an independent directory of AI tools: pricing, features, pros and cons, and alternatives on one page, with sponsored spots always labeled.",
  alternates: { canonical: "/about" },
};

const RULES = [
  {
    n: "01",
    t: "Submissions are screened.",
    d: "Every submission waits in a review queue. Duplicates, dead sites, spam and tools that only use AI as a label are turned away.",
  },
  {
    n: "02",
    t: "Paid spots are labeled.",
    d: "Makers can pay to be listed sooner or to appear in Spotlight spots. Those spots say Sponsored, their links carry rel=\"sponsored\", and payment never changes a listing's pros and cons or its reader ratings.",
  },
  {
    n: "03",
    t: "Ratings come from readers.",
    d: "Star ratings are the average of reviews from readers who confirmed their email address, one review per person per tool. Nothing else is shown as a rating.",
  },
  {
    n: "04",
    t: "Verified means the maker.",
    d: "A Verified badge means the people behind the tool proved it: they confirmed an email address on the tool's own domain, or we checked their claim by hand.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-ink-200">
        <div className="mesh-bg absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-4xl px-5 lg:px-8 pt-20 pb-20 md:pt-28 md:pb-28">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">
            About
          </p>
          <h1 className="mt-3 text-balance text-[48px] font-semibold leading-[1.02] tracking-[-0.035em] text-ink-900 md:text-[80px]">
            A bird&apos;s eye view of the AI tools worth trying.
          </h1>
          <p className="mt-6 max-w-2xl text-[19px] leading-[1.55] text-ink-500 md:text-[21px]">
            AI BirdView is an independent directory of AI tools. Each listing puts what you need
            to choose on one page: what the tool does, what it costs, where it falls short, and
            what to try instead.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 lg:px-8 py-20 md:py-28">
        <p className="font-display text-[28px] leading-[1.25] tracking-[-0.01em] text-ink-800 md:text-[40px]">
          New AI tools launch every day, and most of them look the same from their homepage. We
          sort them into categories, compare the ones people search for, and revise the buying
          guides when prices and plans change.
        </p>
      </section>

      {/* How the directory works */}
      <section className="bg-ink-50/60 border-y border-ink-200">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-24 md:py-28">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">
            How it works
          </p>
          <h2 className="mt-3 max-w-2xl text-[34px] font-semibold leading-[1.05] tracking-[-0.028em] text-ink-900 md:text-[48px]">
            Four rules we keep.
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {RULES.map((p) => (
              <div key={p.n} className="rounded-3xl border border-ink-200 bg-ink-0 p-8">
                <div className="text-[13px] font-semibold text-kiwi-700">{p.n}</div>
                <h3 className="mt-3 text-[22px] font-semibold tracking-[-0.022em] text-ink-900">{p.t}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-500">{p.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How the site is paid for */}
      <section id="money" className="mx-auto max-w-4xl px-5 lg:px-8 py-24 md:py-28">
        <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">
          How we make money
        </p>
        <h2 className="mt-3 max-w-2xl text-[34px] font-semibold leading-[1.05] tracking-[-0.028em] text-ink-900 md:text-[48px]">
          Free to read, paid for by makers.
        </h2>
        <div className="mt-6 max-w-2xl space-y-4 text-[16px] leading-relaxed text-ink-600">
          <p>
            Listing a tool is free. Makers who want more can pay for a Launch (listed the same
            day, then a week in Spotlight), a month of Spotlight, or a sponsored review. A
            sponsored review is written by us, keeps the cons, and says it&apos;s sponsored at the
            top.
          </p>
          <p>
            Makers can also claim their listing to correct it. If something on a page is wrong
            and it isn&apos;t your tool, email us and we&apos;ll fix it.
          </p>
        </div>
        <Link
          href="/submit#promote"
          className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-kiwi-700 hover:underline"
        >
          See the options for makers →
        </Link>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-ink-900 text-ink-0">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-200">
                Talk to us
              </p>
              <h2 className="mt-3 text-[36px] font-semibold leading-[1.05] tracking-[-0.028em] md:text-[52px]">
                Questions, corrections, partnerships.
              </h2>
              <p className="mt-8 text-[15px]">
                <a className="hover:underline" href="mailto:hello@aibirdview.com">
                  hello@aibirdview.com
                </a>
              </p>
            </div>
            <div className="rounded-3xl border border-ink-700 bg-ink-900/70 p-8">
              <h3 className="text-[20px] font-semibold tracking-[-0.022em]">Built an AI tool?</h3>
              <p className="mt-2 text-[14.5px] text-ink-300">
                Submit it for free. We email you the moment it&apos;s live.
              </p>
              <Link
                href="/submit"
                className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-kiwi-500 px-5 py-2.5 text-[14px] font-medium text-ink-900 hover:bg-kiwi-400"
              >
                Submit your tool →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
