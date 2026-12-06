// Counts page views and clicks out of the site for AI BirdView's own stats
// (see src/lib/stats.ts and /admin/stats). It sends only a page path, the
// site a visit came from, and which tool or site a link pointed to. No
// cookies; each thing is counted once per browser-tab session.

const ENDPOINT = "/api/e";
const SKIP = /^\/(admin|account|api|signin|claim)(\/|$)/;

type Hit = { t: "view"; p: string; r?: string } | { t: "out"; s: string } | { t: "ext"; h: string };

function once(key: string) {
  try {
    const store = "abv:seen";
    const list: string[] = JSON.parse(sessionStorage.getItem(store) || "[]");
    if (list.includes(key)) return false;
    list.push(key);
    sessionStorage.setItem(store, JSON.stringify(list.slice(-300)));
    return true;
  } catch {
    return true;
  }
}

function send(hit: Hit) {
  try {
    // Automated browsers and local previews (which share the live database) don't count.
    if (navigator.webdriver || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
    const body = JSON.stringify(hit);
    if (!navigator.sendBeacon?.(ENDPOINT, body)) {
      void fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => {});
    }
  } catch {
    // Stats must never get in the way of the page.
  }
}

function bare(host: string) {
  return host.toLowerCase().replace(/^www\./, "");
}

function view(path: string, referrer?: string) {
  if (SKIP.test(path) || !once(`v:${path}`)) return;
  send({ t: "view", p: path, ...(referrer ? { r: referrer } : {}) });
}

function onLinkClick(e: MouseEvent) {
  if (e.type === "auxclick" && e.button !== 1) return;
  const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!link) return;
  const slug = link.dataset.out;
  if (slug) {
    if (once(`o:${slug}`)) send({ t: "out", s: slug });
    return;
  }
  const url = new URL(link.href, location.href);
  if (!/^https?:$/.test(url.protocol) || bare(url.hostname) === bare(location.hostname)) return;
  const host = bare(url.hostname);
  if (once(`x:${host}`)) send({ t: "ext", h: host });
}

try {
  const from = document.referrer ? bare(new URL(document.referrer).hostname) : "";
  view(location.pathname, from && from !== bare(location.hostname) ? from : undefined);
  document.addEventListener("click", onLinkClick, true);
  document.addEventListener("auxclick", onLinkClick, true);
} catch {
  // Ignore: see send().
}

export function onRouterTransitionStart(url: string) {
  try {
    view(new URL(url, location.href).pathname);
  } catch {
    // Ignore: see send().
  }
}
