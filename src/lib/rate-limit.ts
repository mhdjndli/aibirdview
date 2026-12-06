// A small in-memory limiter for public endpoints. Per server process, which
// is fine for one long-running `next start` instance; it only has to stop a
// single client from flooding a form or the stats beacon.

const buckets = new Map<string, { n: number; reset: number }>();

/** True while `key` has made fewer than `limit` calls in the current window. */
export function allow(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) {
    if (buckets.size > 10_000) {
      for (const [k, b] of buckets) if (b.reset < now) buckets.delete(k);
    }
    buckets.set(key, { n: 1, reset: now + windowMs });
    return true;
  }
  bucket.n += 1;
  return bucket.n <= limit;
}

export function clientIp(req: Request) {
  return (
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown"
  );
}
