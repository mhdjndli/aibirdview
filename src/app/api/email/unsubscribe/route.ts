import { NextResponse } from "next/server";
import { optOut, verifyOptOutToken } from "@/lib/email-optout";
import { SITE } from "@/lib/site";

// Stops offer emails to the address a signed link stands for (see src/lib/email-optout.ts).
async function optOutFrom(req: Request) {
  const email = await verifyOptOutToken(new URL(req.url).searchParams.get("t") ?? "");
  if (email) await optOut(email);
  return email !== null;
}

// GET: the Unsubscribe link in an offer email's footer.
export async function GET(req: Request) {
  const ok = await optOutFrom(req);
  return NextResponse.redirect(`${SITE.url}/unsubscribed${ok ? "" : "?status=invalid"}`, 303);
}

// POST: one-click unsubscribe from the mail app (List-Unsubscribe-Post).
export async function POST(req: Request) {
  const ok = await optOutFrom(req);
  return new Response(null, { status: ok ? 200 : 400 });
}
