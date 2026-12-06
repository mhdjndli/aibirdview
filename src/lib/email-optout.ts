import { createHmac, randomBytes, timingSafeEqual } from "crypto";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/site";

// Offer emails (the Launch and guide spot offers, the day-7 reminder) carry
// a link that stops them. Addresses that used it are kept in the Setting
// "emailOptOuts" ({ [email]: when }). Links are signed with a random secret
// kept in the Setting "emailOptOutSecret", so the scripts that send offers
// and the site that checks the links share it without an extra env variable.
const OPT_OUTS_KEY = "emailOptOuts";
const SECRET_KEY = "emailOptOutSecret";

function normalize(email: string) {
  return email.trim().toLowerCase();
}

async function loadSecret(): Promise<string> {
  const row = await prisma.setting.findUnique({ where: { key: SECRET_KEY } });
  if (typeof row?.value === "string") return row.value;
  try {
    await prisma.setting.create({ data: { key: SECRET_KEY, value: randomBytes(32).toString("hex") } });
  } catch (err) {
    // Created by another process in the meantime: use theirs.
    if (!(err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002")) throw err;
  }
  const created = await prisma.setting.findUniqueOrThrow({ where: { key: SECRET_KEY } });
  return created.value as string;
}

let secret: Promise<string> | undefined;
function getSecret() {
  secret ??= loadSecret().catch((err) => {
    secret = undefined;
    throw err;
  });
  return secret;
}

function sign(email: string, key: string) {
  return createHmac("sha256", key).update(normalize(email)).digest("base64url").slice(0, 32);
}

/** The opt-out link for an address: its own email, encoded, plus a signature. */
export async function optOutUrl(email: string) {
  const address = normalize(email);
  const token = `${Buffer.from(address).toString("base64url")}.${sign(address, await getSecret())}`;
  return `${SITE.url}/api/email/unsubscribe?t=${token}`;
}

/** Headers that give mail apps their own unsubscribe button (RFC 8058 one-click). */
export function optOutHeaders(url: string) {
  return { "List-Unsubscribe": `<${url}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" };
}

/** The address a valid token stands for, or null. */
export async function verifyOptOutToken(token: string): Promise<string | null> {
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  const address = Buffer.from(encoded, "base64url").toString();
  if (!address.includes("@")) return null;
  const expected = Buffer.from(sign(address, await getSecret()));
  const given = Buffer.from(signature);
  return expected.length === given.length && timingSafeEqual(expected, given) ? normalize(address) : null;
}

/** Stops offer emails to an address. A single statement, so concurrent opt-outs can't lose one. */
export async function optOut(email: string) {
  const entry = JSON.stringify({ [normalize(email)]: new Date().toISOString() });
  // Existing entries win, so an address keeps the date it first opted out.
  await prisma.$executeRaw`
    INSERT INTO "Setting" ("key", "value") VALUES (${OPT_OUTS_KEY}, ${entry}::jsonb)
    ON CONFLICT ("key") DO UPDATE SET "value" = EXCLUDED."value" || "Setting"."value"`;
}

/** Every address that opted out, lowercased. */
export async function optedOutEmails(): Promise<Set<string>> {
  const row = await prisma.setting.findUnique({ where: { key: OPT_OUTS_KEY } });
  return new Set(Object.keys((row?.value as Record<string, string> | undefined) ?? {}));
}
