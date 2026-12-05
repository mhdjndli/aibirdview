import Link from "next/link";
import { listSentEmails, type SentEmail } from "@/lib/email";

export const metadata = { title: "Emails | Admin" };
export const dynamic = "force-dynamic";

// Email kinds, told apart by subject (Resend's list doesn't return tags).
const KINDS = [
  { id: "reminder", label: "Day-7 reminder", match: / is still in the free queue$/ },
  { id: "confirmation", label: "Submission confirmation", match: /: review starts now$/ },
  { id: "approved", label: "Approved / live", match: / is (now|already) live on / },
  { id: "rejected", label: "Rejected", match: /^We couldn't list / },
  { id: "payment", label: "Payment receipt", match: /^Payment received: / },
  { id: "owner", label: "Owner updates", match: /^(Your changes to |You can now manage )/ },
  { id: "code", label: "Verification code", match: / verification code$/ },
  { id: "admin", label: "Admin alerts", match: /^(New submission|Paid|Claim needs review|Listing claimed|Listing updated): / },
] as const;

type KindId = (typeof KINDS)[number]["id"] | "other";

function kindOf(e: SentEmail): KindId {
  return KINDS.find((k) => k.match.test(e.subject))?.id ?? "other";
}

function kindLabel(id: KindId) {
  return KINDS.find((k) => k.id === id)?.label ?? "Other";
}

const EVENT_STYLE: Record<string, string> = {
  delivered: "bg-kiwi-100 text-kiwi-800",
  opened: "bg-kiwi-200 text-kiwi-900",
  clicked: "bg-kiwi-300 text-kiwi-900",
  bounced: "bg-red-100 text-red-800",
  failed: "bg-red-100 text-red-800",
  complained: "bg-red-100 text-red-800",
  suppressed: "bg-amber-100 text-amber-800",
  delivery_delayed: "bg-amber-100 text-amber-800",
};

export default async function EmailsPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string; q?: string; after?: string }>;
}) {
  const { kind, q, after } = await searchParams;
  const query = q?.trim().toLowerCase() ?? "";

  let page: Awaited<ReturnType<typeof listSentEmails>> | null = null;
  let error: string | null = null;
  try {
    page = await listSentEmails(after);
  } catch (err) {
    error = (err as Error).message;
  }

  const all = page?.emails ?? [];
  const rows = all.filter(
    (e) =>
      (!kind || kindOf(e) === kind) &&
      (!query || e.to.some((t) => t.toLowerCase().includes(query)) || e.subject.toLowerCase().includes(query))
  );
  const counts = new Map<KindId, number>();
  for (const e of all) counts.set(kindOf(e), (counts.get(kindOf(e)) ?? 0) + 1);

  const href = (p: { kind?: string | null; after?: string | null }) => {
    const sp = new URLSearchParams();
    const k = p.kind === undefined ? kind : p.kind;
    if (k) sp.set("kind", k);
    if (q) sp.set("q", q);
    if (p.after) sp.set("after", p.after);
    const s = sp.toString();
    return `/admin/emails${s ? `?${s}` : ""}`;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[26px] font-semibold tracking-[-0.022em] text-ink-900">Emails</h1>
        <p className="mt-1 text-[13.5px] text-ink-500">
          Everything the site sent from support@aibirdview.com, newest first, read live from Resend.{" "}
          {after ? "Showing an older page." : "Showing the latest 100."} Click a subject to open it in Resend.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Chip href={href({ kind: null })} active={!kind} label={`All (${all.length})`} />
        {[...KINDS.map((k) => k.id), "other" as const].map((id) =>
          counts.get(id) ? (
            <Chip key={id} href={href({ kind: id })} active={kind === id} label={`${kindLabel(id)} (${counts.get(id)})`} />
          ) : null
        )}
        <form action="/admin/emails" className="ml-auto flex items-center gap-2">
          {kind && <input type="hidden" name="kind" value={kind} />}
          <input
            name="q"
            defaultValue={q}
            placeholder="Search recipient or subject"
            className="w-64 rounded-full border border-ink-200 bg-ink-0 px-3.5 py-1.5 text-[13px] outline-none focus:border-ink-400"
          />
        </form>
      </div>

      {error ? (
        <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 p-12 text-center">
          <p className="text-[15px] font-medium text-ink-800">Couldn&apos;t load emails from Resend.</p>
          <p className="mt-1 text-[13.5px] text-ink-500">{error}</p>
        </div>
      ) : rows.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-ink-200 bg-ink-50/60 p-12 text-center text-[14px] text-ink-500">
          No emails on this page match.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-ink-200 bg-ink-0">
          <table className="w-full text-[13.5px]">
            <thead className="bg-ink-50 text-left text-[12px] font-medium text-ink-500">
              <tr>
                <th className="px-4 py-2.5">Sent</th>
                <th className="px-4 py-2.5">To</th>
                <th className="px-4 py-2.5">Subject</th>
                <th className="px-4 py-2.5">Type</th>
                <th className="px-4 py-2.5">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.id} className="border-t border-ink-100 align-top">
                  <td className="whitespace-nowrap px-4 py-3 text-ink-500">
                    {new Date(e.createdAt).toLocaleString("en-US", {
                      month: "short",
                      day: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </td>
                  <td className="px-4 py-3 text-ink-800">{e.to.join(", ")}</td>
                  <td className="px-4 py-3">
                    <a
                      href={`https://resend.com/emails/${e.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-ink-900 hover:text-kiwi-700"
                    >
                      {e.subject}
                    </a>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3 text-[12.5px] text-ink-600">{kindLabel(kindOf(e))}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                        EVENT_STYLE[e.lastEvent] ?? "bg-ink-100 text-ink-700"
                      }`}
                    >
                      {e.lastEvent.replace(/_/g, " ")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-between text-[13px]">
        {after ? (
          <Link href={href({ after: null })} className="text-ink-600 hover:text-kiwi-700">
            ← Latest
          </Link>
        ) : (
          <span />
        )}
        {page?.next && (
          <Link href={href({ after: page.next })} className="font-medium text-ink-900 hover:text-kiwi-700">
            Older →
          </Link>
        )}
      </div>
    </div>
  );
}

function Chip({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-3 py-1 text-[12.5px] font-medium ${
        active ? "border-ink-900 bg-ink-900 text-ink-0" : "border-ink-200 bg-ink-0 text-ink-700 hover:border-ink-400"
      }`}
    >
      {label}
    </Link>
  );
}
