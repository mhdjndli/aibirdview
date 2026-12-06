import type { OwnerMethod, OwnerStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { checkClaim } from "@/lib/claim-domain";

// "Verified" on a listing means its maker proved they run the tool: an active
// owner who confirmed an email address on the tool's own domain (when
// submitting it or when claiming it), or one an admin approved by hand. It is
// not an editorial rating. Tool.verified caches the answer for list pages.

type Owner = { email: string; method: OwnerMethod; status: OwnerStatus };

export function ownerVerifies(owner: Owner, toolUrl: string) {
  if (owner.status !== "ACTIVE") return false;
  if (owner.method === "EMAIL_DOMAIN" || owner.method === "MANUAL") return true;
  return checkClaim(owner.email, toolUrl).ok;
}

/** Recomputes Tool.verified from the tool's owners. Returns the new value. */
export async function refreshVerified(toolId: string) {
  const tool = await prisma.tool.findUnique({
    where: { id: toolId },
    select: { url: true, verified: true, owners: { select: { email: true, method: true, status: true } } },
  });
  if (!tool) return false;
  const verified = tool.owners.some((o) => ownerVerifies(o, tool.url));
  if (verified !== tool.verified) await prisma.tool.update({ where: { id: toolId }, data: { verified } });
  return verified;
}
