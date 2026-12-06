import { NextResponse } from "next/server";
import { confirmSubscription } from "@/lib/newsletter";
import { SITE } from "@/lib/site";

// GET /api/newsletter/confirm?token=…: the link in the confirmation email.
export async function GET(req: Request) {
  const token = new URL(req.url).searchParams.get("token") ?? "";
  const ok = token.length >= 20 && (await confirmSubscription(token));
  return NextResponse.redirect(`${SITE.url}/newsletter?status=${ok ? "confirmed" : "invalid"}`, 303);
}
