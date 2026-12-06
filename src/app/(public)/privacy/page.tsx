import Link from "next/link";
import { FREE_REVIEW_DAYS } from "@/lib/approve-submission";

export const metadata = {
  title: "Privacy and terms | AI BirdView",
  description: "What AI BirdView collects, why, and the terms for submitting and promoting a tool.",
  alternates: { canonical: "/privacy" },
};

const SECTIONS: { h: string; p: string[] }[] = [
  {
    h: "What we collect",
    p: [
      "If you submit a tool, write a review, claim a listing or sign up for the newsletter, we keep the email address you confirmed and what you sent us. Reviews show the name you give; your email is never shown.",
      "To count visits we record which pages are viewed, which links out of the site are clicked, and which website a visit came from. We don't use cookies for this, and we don't store IP addresses or anything that identifies you.",
      "Signing in to manage a listing sets one cookie that keeps you signed in. It holds your confirmed email address and nothing else.",
    ],
  },
  {
    h: "Who else handles it",
    p: [
      "Payments are processed by Stripe; we never see your card details. Email is sent through Resend. The site and its database are hosted on Railway. We don't sell or rent personal information to anyone.",
    ],
  },
  {
    h: "Email",
    p: [
      "We email you about things you started: a verification code, your submission, your listing, a payment. Now and then we email makers an offer for their submission or listing, such as a faster review or a paid placement, and every offer has an unsubscribe link. The newsletter goes only to people who confirmed their subscription, and every issue has an unsubscribe link.",
      "To have your data deleted, email hello@aibirdview.com from the address you used.",
    ],
  },
  {
    h: "Submitting a tool",
    p: [
      `Submitting is free. Free submissions are reviewed within ${FREE_REVIEW_DAYS} days, and we may decline any tool that breaks the listing guidelines. You must have the right to submit the tool and the images you upload.`,
      "We write and edit listing pages, categories and guides at our discretion. Makers who claim a listing can correct its description, pricing and images.",
    ],
  },
  {
    h: "Paid options",
    p: [
      "Launch, Spotlight and sponsored reviews are one-time payments, not subscriptions. If we can't list a tool you paid to launch, we refund the payment in full. Spotlight runs for the days you bought and then ends on its own.",
      "Paid placements are labeled Sponsored and their links carry rel=\"sponsored\". Paying never changes a listing's pros and cons or its reader ratings. A sponsored review is written by us, keeps the cons, and is labeled sponsored.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 lg:px-8">
      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">Privacy and terms</p>
      <h1 className="mt-3 text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-900 md:text-[52px]">
        Plain answers about your data and our terms.
      </h1>
      <p className="mt-4 text-[14px] text-ink-500">Last updated December 5, 2026.</p>
      <div className="mt-10 space-y-10">
        {SECTIONS.map((s) => (
          <div key={s.h}>
            <h2 className="text-[22px] font-semibold tracking-[-0.022em] text-ink-900">{s.h}</h2>
            {s.p.map((p) => (
              <p key={p.slice(0, 40)} className="mt-3 text-[16px] leading-relaxed text-ink-600">
                {p}
              </p>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-12 text-[15px] text-ink-600">
        Questions? See <Link href="/about#contact" className="text-kiwi-700 hover:underline">how to reach us</Link>.
      </p>
    </section>
  );
}
