import Link from "next/link";

export const metadata = {
  title: "Unsubscribed | AI BirdView",
  robots: { index: false, follow: false },
};

// Where the Unsubscribe link in offer emails lands (/api/email/unsubscribe).
export default async function UnsubscribedPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const invalid = status === "invalid";
  return (
    <section className="mx-auto max-w-2xl px-5 py-20 text-center lg:px-8">
      <h1 className="text-balance text-[34px] font-semibold tracking-[-0.028em] text-ink-900 md:text-[44px]">
        {invalid ? "That link didn't work." : "You're unsubscribed."}
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-[16px] leading-relaxed text-ink-600">
        {invalid
          ? "Use the Unsubscribe link in the latest email you got from us."
          : "We won't send you any more offers. We'll still email you about things you start, like a submission, your listing, a sign-in code or a payment."}
      </p>
      <div className="mt-8 text-[14px]">
        <Link href="/tools" className="text-kiwi-700 hover:underline">
          Browse the directory
        </Link>
      </div>
    </section>
  );
}
