import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { autoApprovePendingSubmissions } from "@/lib/approve-submission";
import { sendFastTrackReminders } from "@/lib/submission-reminders";

// Publishes every PENDING submission whose publishBy deadline has passed
// (FREE_REVIEW_DAYS after submitting, or FAST_TRACK_HOURS after paying).
// Triggered hourly from instrumentation.ts; can also be hit by an external
// scheduler with `Authorization: Bearer $CRON_SECRET`. The same sweep sends the
// day-7 same-day review reminders (src/lib/submission-reminders.ts).

function authorized(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true;
  return (
    req.headers.get("authorization") === `Bearer ${secret}` ||
    req.headers.get("x-cron-secret") === secret
  );
}

async function run(req: Request) {
  if (!authorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await autoApprovePendingSubmissions();

  if (result.approved.length > 0) {
    revalidatePath("/");
    revalidatePath("/tools");
    for (const slug of new Set(result.approved.map((a) => a.categorySlug))) {
      revalidatePath(`/categories/${slug}`);
    }
    console.log(
      `[auto-approve] Published ${result.approved.length} submission(s):`,
      result.approved.map((a) => a.toolSlug).join(", ")
    );
  }

  const reminders = await sendFastTrackReminders();
  if (reminders.sent.length > 0 || reminders.failed.length > 0) {
    console.log(
      `[reminders] Sent ${reminders.sent.length}, failed ${reminders.failed.length}:`,
      [...reminders.sent, ...reminders.failed].join(", ")
    );
  }

  return NextResponse.json({ ...result, reminders });
}

export async function POST(req: Request) {
  return run(req);
}

export async function GET(req: Request) {
  return run(req);
}
