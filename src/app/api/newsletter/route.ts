import { NextResponse } from "next/server";
import { z } from "zod";
import { allow, clientIp } from "@/lib/rate-limit";
import { newsletterSource, subscribe } from "@/lib/newsletter";

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(160),
  source: z.string().max(20).optional(),
});

// POST /api/newsletter: sign up, then confirm from the emailed link.
export async function POST(req: Request) {
  if (!allow(`nl:${clientIp(req)}`, 8, 10 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many sign-ups from here. Try again in a few minutes." }, { status: 429 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Enter a valid email address." }, { status: 422 });

  const status = await subscribe(parsed.data.email, newsletterSource(parsed.data.source));
  return NextResponse.json({ ok: true, status });
}
