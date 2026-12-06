"use client";

import { useState } from "react";

type State = { kind: "idle" | "pending" } | { kind: "done"; message: string } | { kind: "error"; message: string };

const DONE: Record<string, string> = {
  sent: "Check your inbox and click the link to confirm.",
  wait: "We just sent you a link. Check your inbox (and spam folder).",
  active: "You're already subscribed. Thanks!",
};

/**
 * Newsletter sign-up. `footer` is the compact pill in the site footer; `card`
 * is the boxed version used inside guides and on /newsletter.
 */
export function NewsletterForm({ source, variant = "footer" }: { source: string; variant?: "footer" | "card" }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ kind: "idle" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState({ kind: "pending" });
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, source }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Try again.");
      setState({ kind: "done", message: DONE[data.status] ?? DONE.sent });
    } catch (err) {
      setState({ kind: "error", message: (err as Error).message });
    }
  }

  const note =
    state.kind === "done" ? (
      <p className="mt-2 text-[12.5px] text-kiwi-700" role="status">{state.message}</p>
    ) : state.kind === "error" ? (
      <p className="mt-2 text-[12.5px] text-rose-600" role="alert">{state.message}</p>
    ) : null;

  const field = (
    <input
      type="email"
      required
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="you@company.com"
      aria-label="Email address"
      className="min-w-0 flex-1 bg-transparent px-4 py-2.5 text-[14px] text-ink-800 placeholder:text-ink-400 outline-none"
    />
  );
  const button = (
    <button
      type="submit"
      disabled={state.kind === "pending"}
      className="shrink-0 bg-ink-900 px-4 text-[13px] font-medium text-ink-0 transition-colors hover:bg-ink-700 disabled:opacity-60"
    >
      {state.kind === "pending" ? "…" : "Subscribe"}
    </button>
  );

  if (variant === "card") {
    return (
      <div className="rounded-2xl border border-ink-200 bg-ink-50/70 p-6">
        <p className="text-[17px] font-semibold tracking-[-0.02em] text-ink-900">Get the weekly AI tools email</p>
        <p className="mt-1 text-[14px] leading-relaxed text-ink-600">
          New tools worth a look, price changes and shutdowns, and our latest guides. One email a week,
          unsubscribe any time.
        </p>
        <form onSubmit={submit} className="mt-4 flex max-w-md overflow-hidden rounded-full border border-ink-200 bg-ink-0 focus-within:border-ink-400">
          {field}
          {button}
        </form>
        {note}
      </div>
    );
  }

  return (
    <div>
      <form onSubmit={submit} className="mt-6 flex max-w-sm overflow-hidden rounded-full border border-ink-200 bg-ink-0 transition-colors focus-within:border-ink-400">
        {field}
        {button}
      </form>
      {note ?? (
        <p className="mt-2 text-[12px] text-ink-400">Weekly: new AI tools, price changes and shutdowns.</p>
      )}
    </div>
  );
}
