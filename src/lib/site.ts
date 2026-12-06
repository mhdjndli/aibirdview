export const SITE = {
  name: "AI BirdView",
  url: process.env.SITE_URL || "https://aibirdview-production.up.railway.app",
  shortDescription:
    "A premium, human-curated directory of the AI tools worth your time.",
  twitter: "@aibirdview",
};

export function absoluteUrl(path: string) {
  return SITE.url.replace(/\/$/, "") + (path.startsWith("/") ? path : `/${path}`);
}

/**
 * A tool's website with utm_source added, so makers see AI BirdView in their
 * own analytics. Links that already carry a utm_source keep theirs.
 */
export function outboundUrl(url: string) {
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol) || u.searchParams.has("utm_source")) return url;
    u.searchParams.set("utm_source", "aibirdview");
    return u.toString();
  } catch {
    return url;
  }
}
