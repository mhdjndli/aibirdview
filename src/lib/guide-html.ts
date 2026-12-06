import { outboundUrl } from "@/lib/site";

// Best-of guides are stored as finished HTML (scripts/blog renders them, and
// the admin editor can change them). When a guide is shown, this dresses the
// tools it links to: logos in the first column of its comparison tables and
// on its numbered entries ("3. Jasper: best for marketing teams"), and a
// Visit link under each entry. Only tools that are listed are touched, and
// the HTML is our own, so plain string work is enough.

export type GuideTool = {
  slug: string;
  name: string;
  url: string;
  logoMediaId: string | null;
  /** In a paid placement right now: its links carry rel="sponsored". */
  sponsored: boolean;
};

const TOOL_LINK = /href="\/tools\/([a-z0-9-]+)"/g;

/** Every tool slug the HTML links to, in order of first appearance. */
export function linkedToolSlugs(html: string): string[] {
  return [...new Set([...html.matchAll(TOOL_LINK)].map((m) => m[1]))];
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const text = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .toLowerCase();

function logo(tool: GuideTool, cls: string, size: number) {
  return tool.logoMediaId
    ? `<img src="/api/media/${tool.logoMediaId}" alt="" class="${cls}" width="${size}" height="${size}" loading="lazy">`
    : "";
}

/** The link out to a tool's site: tracked as a click, and marked sponsored when it's a paid placement. */
export function visitLink(tool: GuideTool, label: string, cls: string) {
  const rel = tool.sponsored ? "sponsored noopener" : "noopener";
  return `<a href="${esc(outboundUrl(tool.url))}" target="_blank" rel="${rel}" data-out="${tool.slug}" class="${cls}">${esc(label)}</a>`;
}

/** The dressed HTML, and the tools of its numbered entries in order (for ItemList data). */
export function decorateGuide(html: string, tools: Map<string, GuideTool>): { html: string; entries: GuideTool[] } {
  const entries: GuideTool[] = [];
  if (tools.size === 0) return { html, entries };

  // Comparison tables: a logo before the tool named in each row's first cell.
  let out = html.replace(
    /(<tr>\s*<t[dh][^>]*>\s*(?:<p>)?\s*)<a href="\/tools\/([a-z0-9-]+)">/g,
    (match, lead: string, slug: string) => {
      const tool = tools.get(slug);
      if (!tool?.logoMediaId) return match;
      return `${lead}<a href="/tools/${slug}" class="tool-cell">${logo(tool, "tool-cell-logo", 24)}`;
    },
  );

  // Numbered entries: "<h3>3. Jasper: ...</h3>" and everything up to the next heading.
  const parts = out.split(/(?=<h[23][\s>])/);
  out = parts
    .map((part) => {
      const head = /^<h3>(\s*\d+\.\s[\s\S]*?)<\/h3>/.exec(part);
      if (!head) return part;
      const body = part.slice(head[0].length);
      // The first linked tool the heading names, so a comparison link in the
      // entry ("unlike Jasper, ...") can't relabel it.
      const title = text(head[1]);
      const tool = linkedToolSlugs(head[1] + body)
        .map((slug) => tools.get(slug))
        .find((t) => t && title.includes(t.name.toLowerCase()));
      if (!tool) return part;
      entries.push(tool);

      const heading = `<h3 class="guide-entry">${logo(tool, "guide-entry-logo", 40)}<span>${head[1]}</span></h3>`;
      const links = `<p class="guide-entry-links">${visitLink(tool, `Visit ${tool.name}`, "guide-visit")}<a href="/tools/${tool.slug}" class="guide-more">${esc(tool.name)} pricing, pros and cons</a></p>`;
      // After the entry's pros, cons and pricing list, or at the end of the entry.
      const listEnd = body.indexOf("</ul>");
      const withLinks =
        listEnd >= 0 ? body.slice(0, listEnd + 5) + links + body.slice(listEnd + 5) : body + links;
      return heading + withLinks;
    })
    .join("");

  return { html: out, entries };
}

/**
 * Where the sponsored spots go: right after the guide's first comparison
 * table, or before its second section when it has no table.
 */
export function sponsoredSlot(html: string): number {
  const table = html.indexOf("</table>");
  if (table >= 0) return table + "</table>".length;
  const h2s = [...html.matchAll(/<h2[\s>]/g)];
  return h2s.length > 1 ? h2s[1].index! : html.length;
}
