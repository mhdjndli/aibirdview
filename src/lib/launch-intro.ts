import { prisma } from "@/lib/prisma";
import { LAUNCH_INTRO } from "@/lib/featured";

// The submissions the one-time Launch offer (LAUNCH_INTRO) was emailed about,
// kept in one Setting: { [submissionId]: { email, sentAt } }. The send script
// adds to it, and checkout charges the lower price only for submissions in it.
const LOG_KEY = "launchIntroOffers";

export type IntroLog = Record<string, { email: string; sentAt: string }>;

export async function readIntroLog(): Promise<IntroLog> {
  const row = await prisma.setting.findUnique({ where: { key: LOG_KEY } });
  return (row?.value as IntroLog | undefined) ?? {};
}

/** Records one send. A single statement, so concurrent writes can't lose an entry. */
export async function logIntroSent(submissionId: string, email: string) {
  const entry = JSON.stringify({ [submissionId]: { email, sentAt: new Date().toISOString() } });
  await prisma.$executeRaw`
    INSERT INTO "Setting" ("key", "value") VALUES (${LOG_KEY}, ${entry}::jsonb)
    ON CONFLICT ("key") DO UPDATE SET "value" = "Setting"."value" || EXCLUDED."value"`;
}

/** Why a submission can't buy Launch at the lower price now, or null if it can. */
export async function introPriceClosed(submissionId: string, now = new Date()): Promise<"ended" | "unavailable" | null> {
  if (now >= LAUNCH_INTRO.endsAt) return "ended";
  return submissionId in (await readIntroLog()) ? null : "unavailable";
}
