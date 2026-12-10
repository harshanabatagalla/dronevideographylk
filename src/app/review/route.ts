import { site } from "@/lib/site";

/**
 * dronevideography.lk/review: a short, easy to share address for the Google review form,
 * to paste into WhatsApp after a shoot. It asks every client the same way, with no gating
 * and no reward, which is what Google's review policy requires.
 * 302, not 301, so the target can change without browsers keeping the old one.
 */
export function GET() {
  return new Response(null, {
    status: 302,
    headers: { Location: site.googleReviewUrl, "Cache-Control": "public, max-age=3600" },
  });
}
