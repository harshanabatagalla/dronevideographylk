import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * `?_rsc=` addresses are the data files Next.js fetches in the background so a click on a link
 * opens the next page fast. They are not pages, and the page Google renders does not need them,
 * because each page carries its own data inside its HTML. In Search Console's crawl stats they
 * were 68% of Googlebot's requests (Oct to Dec 2026), which left little for new posts. Blocking
 * them keeps Googlebot on real pages. The wildcard form is supported by Google and Bing.
 */
const RSC_DISALLOW =["/*?_rsc=", "/*&_rsc="];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api", ...RSC_DISALLOW],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
