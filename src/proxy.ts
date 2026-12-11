import { NextResponse, type NextRequest } from "next/server";
import { adminBase } from "@/lib/admin-path";
import { chooseRepresentation, hasTextView, textViewPath } from "@/lib/negotiate";

// Kept in sync with SESSION_COOKIE in src/lib/auth.ts. Defined locally so this
// file doesn't import the cookie and crypto helpers.
const SESSION_COOKIE = "dvlk_admin";

/**
 * Admin area address and guard.
 *  - When ADMIN_PATH is set, /admin answers like any missing page and the admin
 *    pages are served from that address instead (rewritten to /admin inside).
 *  - Visitors without a session cookie are sent to the login page. This is only
 *    a cheap presence check; the admin layout, login page and server actions do
 *    the real verification.
 */
export function proxy(request: NextRequest) {
  const base = adminBase();
  const hidden = base !== "/admin";
  const { pathname } = request.nextUrl;

  if (hidden && (pathname === "/admin" || pathname.startsWith("/admin/"))) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }
  if (pathname !== base && !pathname.startsWith(`${base}/`)) return negotiate(request) ?? NextResponse.next();

  const sub = pathname.slice(base.length);
  const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value);

  if (sub !== "/login" && !hasSession) {
    const url = request.nextUrl.clone();
    url.pathname = `${base}/login`;
    url.search = "";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (!hidden) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/admin${sub}`;
  return NextResponse.rewrite(url);
}

/**
 * Optional: answer a normal page address with its text view when the client asks for Markdown
 * (rules in src/lib/negotiate.ts). Off unless AGENT_NEGOTIATION=on, because the CDN must first be
 * set to keep separate cached copies per Accept header. /agent/... works either way.
 *
 * Left alone: other methods, addresses with a query, the app's own page loads (RSC requests),
 * the admin area (handled above), the cart, the API and static files (not matched at all).
 */
function negotiate(request: NextRequest): NextResponse | null {
  if (process.env.AGENT_NEGOTIATION !== "on") return null;
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const { pathname, search } = request.nextUrl;
  if (search || !hasTextView(pathname)) return null;
  if (request.headers.has("rsc") || request.headers.has("next-router-prefetch")) return null;

  const choice = chooseRepresentation(request.headers.get("accept"));
  // The HTML answer is the normal page. Next writes its own Vary header on pages and drops one set
  // here, so "Vary: Accept" on HTML has to come from nginx or the CDN (see docs/ai-visibility.md).
  if (choice === "html") return null;
  if (choice === "none") {
    return new NextResponse("Not acceptable. This page is available as text/html or text/markdown.\n", {
      status: 406,
      headers: { "Content-Type": "text/plain; charset=utf-8", Vary: "Accept", "Cache-Control": "private, no-store" },
    });
  }
  const url = request.nextUrl.clone();
  url.pathname = textViewPath(pathname);
  const response = NextResponse.rewrite(url);
  response.headers.append("Vary", "Accept");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  // The admin address comes from the environment, so every page request comes
  // through here. Static files and API routes never do.
  matcher: ["/((?!_next/|api/|media/|uploads/|favicon.ico|icon.svg|apple-icon.png|robots.txt|sitemap.xml).*)"],
};
