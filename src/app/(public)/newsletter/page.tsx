import { NewsletterForm } from "@/components/NewsletterForm";

export const metadata = {
  title: "AI Tools Newsletter | AI BirdView",
  description:
    "A weekly email with new AI tools worth a look, price changes and shutdowns, and the latest AI BirdView guides.",
  alternates: { canonical: "/newsletter" },
};

const STATUS: Record<string, { tone: "good" | "bad"; text: string }> = {
  confirmed: { tone: "good", text: "You're subscribed. The next issue will land in your inbox." },
  unsubscribed: { tone: "good", text: "You're unsubscribed and won't get any more emails from us." },
  invalid: { tone: "bad", text: "That link has expired or was already used. Sign up again below." },
};

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const notice = status ? STATUS[status] : undefined;
  return (
    <section className="mx-auto max-w-2xl px-5 py-20 lg:px-8">
      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-kiwi-700">Newsletter</p>
      <h1 className="mt-3 text-balance text-[40px] font-semibold leading-[1.05] tracking-[-0.03em] text-ink-900 md:text-[52px]">
        The AI tools worth knowing about, once a week.
      </h1>
      {notice && (
        <p
          className={`mt-6 rounded-xl border px-4 py-3 text-[14px] ${
            notice.tone === "good" ? "border-kiwi-200 bg-kiwi-50 text-kiwi-800" : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          {notice.text}
        </p>
      )}
      <ul className="mt-8 space-y-3 text-[16px] leading-relaxed text-ink-600">
        <li>New tools added to the directory that are worth a look.</li>
        <li>Price changes, new plans and shutdowns of tools people use.</li>
        <li>Our latest buying guides and head-to-head comparisons.</li>
      </ul>
      <div className="mt-10">
        <NewsletterForm source="page" variant="card" />
      </div>
    </section>
  );
}
