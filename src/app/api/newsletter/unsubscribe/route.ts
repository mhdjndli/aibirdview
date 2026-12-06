import { NextResponse } from "next/server";
import { unsubscribe } from "@/lib/newsletter";
import { SITE } from "@/lib/site";

function token(req: Request) {
  return new URL(req.url).searchParams.get("token") ?? "";
}

// GET: the unsubscribe link in each email.
export async function GET(req: Request) {
  const t = token(req);
  const ok = t.length >= 20 && (await unsubscribe(t));
  return NextResponse.redirect(`${SITE.url}/newsletter?status=${ok ? "unsubscribed" : "invalid"}`, 303);
}

// POST: one-click unsubscribe from the mail client (List-Unsubscribe-Post).
export async function POST(req: Request) {
  const t = token(req);
  if (t.length >= 20) await unsubscribe(t);
  return new Response(null, { status: 200 });
}
