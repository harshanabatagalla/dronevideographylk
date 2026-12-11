/**
 * Content negotiation for the text view (/agent). No imports, so src/proxy.ts stays small and the
 * tests can load this file on its own.
 *
 * Rules, in order:
 *  1. /agent/... answers anyone with Markdown. That route does not use this file.
 *  2. At a normal page address, the Accept header decides: Markdown only when the client rates
 *     text/markdown above text/html. Equal ratings, a missing header and anything unclear get the
 *     normal page. When the client refuses both, the answer is 406.
 *  3. No routing by User-Agent. A bot name can be copied by anyone, and Cloudflare's free plan
 *     gives no verified bot signal to this server.
 *
 * Step 2 is off unless AGENT_NEGOTIATION=on, because a shared cache that ignores Vary would hand
 * the Markdown to browsers. Turn it on only after the CDN keys its cache on Accept.
 */

export type Representation = "html" | "markdown" | "none";

type Range = { type: string; subtype: string; q: number };

function parseRanges(accept: string): Range[] {
  const ranges: Range[] = [];
  for (const part of accept.split(",")) {
    const [media, ...params] = part.trim().split(";");
    const [type, subtype] = media.trim().toLowerCase().split("/");
    if (!type || !subtype) continue;
    let q = 1;
    let valid = true;
    for (const p of params) {
      const [key, value] = p.trim().split("=");
      if (key?.trim().toLowerCase() === "q") {
        const n = Number(value?.trim());
        if (value === undefined || value.trim() === "" || !Number.isFinite(n) || n < 0 || n > 1) valid = false;
        else q = n;
      }
    }
    // A range with a broken q is ignored, so an unclear header falls back to the normal page.
    if (valid) ranges.push({ type, subtype, q });
  }
  return ranges;
}

/** The q a client gives one media type: the most specific matching range wins (RFC 9110, 12.5.1). */
function qualityOf(ranges: Range[], type: string, subtype: string): number {
  let best = -1;
  let q = 0;
  for (const r of ranges) {
    const score =
      r.type === type && r.subtype === subtype ? 3 : r.type === type && r.subtype === "*" ? 2 : r.type === "*" && r.subtype === "*" ? 1 : 0;
    if (score > best && score > 0) {
      best = score;
      q = r.q;
    }
  }
  return q;
}

/** Which representation a request should get at a page address that has both. */
export function chooseRepresentation(accept: string | null | undefined): Representation {
  if (!accept || !accept.trim()) return "html";
  const ranges = parseRanges(accept);
  if (ranges.length === 0) return "html";
  const html = qualityOf(ranges, "text", "html");
  const markdown = qualityOf(ranges, "text", "markdown");
  if (html === 0 && markdown === 0) return "none";
  return markdown > html ? "markdown" : "html";
}

/**
 * Page addresses that have a text view. Matches the pages src/lib/agent-view.ts renders. The tests
 * check this against every address in the sitemap, so the two cannot drift apart.
 */
export function hasTextView(pathname: string): boolean {
  if (pathname === "/" || pathname === "/services" || pathname === "/contact" || pathname === "/shop") return true;
  if (/^\/services\/[a-z0-9-]+$/.test(pathname)) return true;
  if (/^\/shop\/[a-z0-9-]+$/.test(pathname)) return pathname !== "/shop/cart";
  if (/^\/blog\/[a-z0-9-]+$/.test(pathname)) return true;
  return false;
}

/** Canonical page path to its text view path. */
export function textViewPath(pathname: string): string {
  return pathname === "/" ? "/agent" : `/agent${pathname}`;
}
