import { createHash } from "node:crypto";
import sitemap from "@/app/sitemap";
import { getDrones, getFootage, getSettings } from "@/lib/db";
import { MARKDOWN_CONTENT_TYPE, agentPath, agentPaths, canonicalPathFromSegments, pageUrl, renderAgentView } from "@/lib/agent-view";

/**
 * The text view: /agent for the home page, /agent/<page path> for the others. Built once at deploy
 * time from the same data as the pages, like the pages themselves. Paths without a text view are 404.
 *
 * Every answer carries Link: rel="canonical" to the normal page, so search engines keep the normal
 * page as the one to index and show. The sitemap lists only the normal pages. The ETag is a hash of
 * the Markdown, so it never matches the HTML page's ETag at the same address when negotiation is on.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return agentPaths().map((path) => ({ path: path === "/" ? [] : path.slice(1).split("/") }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path } = await params;
  const canonical = canonicalPathFromSegments(path);
  const [settings, drones, footage] = await Promise.all([getSettings(), getDrones(), getFootage()]);
  const updated = new Map(
    sitemap().map((entry) => [new URL(entry.url).pathname, String(entry.lastModified ?? "")] as const),
  );
  const body = renderAgentView(canonical, { settings, drones, footage, updated });
  if (!body) {
    return new Response("Not found\n", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  return new Response(body, {
    headers: {
      "Content-Type": MARKDOWN_CONTENT_TYPE,
      Link: `<${pageUrl(canonical)}>; rel="canonical"`,
      "Content-Location": agentPath(canonical),
      ETag: `"md-${createHash("sha256").update(body).digest("base64url").slice(0, 22)}"`,
    },
  });
}
