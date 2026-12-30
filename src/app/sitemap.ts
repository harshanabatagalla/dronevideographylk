import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { footage } from "@/lib/content";
import { products } from "@/lib/shop";
import { services, servicePath, SERVICES_PATH } from "@/lib/services";
import { PERMIT_PATH, RULES_PATH, RULES_REVIEWED } from "@/lib/drone-rules";
import { BLOG_PATH, HOME_POSTS, getPhoto, getPost, postPath, posts } from "@/lib/blog";
import { COMPARE_PATH, COMPARE_UPDATED, PAIR_TITLES, POPULAR, getCompareDrone, pairPath } from "@/lib/compare";
import { SHORT_ANSWERS_DATE, pairAnswer, pairNote } from "@/lib/short-answers";
import { visitorPages } from "@/lib/visitors";

/**
 * lastModified is the date a page's text or links last changed, not the build time and not a
 * design change. Google only trusts lastmod when it is accurate, and it uses a newer date as a
 * reason to crawl the page again and find the new links on it.
 *
 * Update the date here when you change a page. Pages that list blog posts also take the newest
 * listed post's date by themselves (see `newest` below), so putting a new post on the home page
 * or in a service page's guide list moves that page's date without a manual edit.
 */
const UPDATED = {
  /** Portfolio and fleet: no text change since the SEO overhaul. */
  site: "2026-09-28",
  /** The "Read before you book" block. */
  home: "2026-11-09",
  servicesHub: "2026-11-09",
  /** The "What changes the price" list on every service page. */
  services: "2026-12-11",
  /** Links to our guides in each section. RULES_REVIEWED is a separate date: when the rules themselves were re checked. */
  rules: "2026-12-24",
  locations: "2026-11-09",
  /** The "Buying a drone?" box. */
  contact: "2026-12-11",
  /** The price list and questions on the shop page, and the price answer on every product page. */
  shop: "2026-12-24",
  /** Two more popular pairs on the hub, and the insurance cover line and guide links on every pair. */
  compare: "2026-12-24",
  /** The link to the DJI names guide, on the hub only. */
  compareHub: "2026-12-30",
  credits: "2026-12-25",
} as const;

/** The latest of some YYYY-MM-DD dates. */
const newest = (first: string, ...rest: (string | undefined)[]) =>
  rest.reduce<string>((a, d) => (d && d > a ? d : a), first);

const abs = (path: string) => `${site.url}${path}`;
const photo = (id: string) => footage.find((f) => f.id === id);
const photoUrls = (ids: string[]) =>
  ids.map((id) => photo(id)?.poster).filter((p): p is string => Boolean(p)).map(abs);

export default function sitemap(): MetadataRoute.Sitemap {
  const allPhotos = footage.map((f) => abs(f.poster));

  const core: MetadataRoute.Sitemap = [
    { url: abs("/"), lastModified: newest(UPDATED.home, ...HOME_POSTS.map((p) => p.published)), images: allPhotos.slice(0, 6) },
    { url: abs(SERVICES_PATH), lastModified: UPDATED.servicesHub },
    { url: abs(RULES_PATH), lastModified: newest(UPDATED.rules, RULES_REVIEWED) },
    { url: abs(PERMIT_PATH), lastModified: newest(UPDATED.rules, RULES_REVIEWED) },
    { url: abs("/locations"), lastModified: UPDATED.locations, images: allPhotos },
    { url: abs("/portfolio"), lastModified: UPDATED.site, images: allPhotos },
    { url: abs("/fleet"), lastModified: UPDATED.site },
    { url: abs("/shop"), lastModified: newest(UPDATED.shop, ...products.map((p) => p.updated)) },
    { url: abs("/contact"), lastModified: UPDATED.contact },
    { url: abs("/credits"), lastModified: UPDATED.credits },
    ...visitorPages.map((p) => ({ url: abs(p.path), lastModified: p.updated, images: photoUrls(p.photos) })),
  ];

  // A service page lists its guides, so it changes when a new guide joins the list. Set the
  // service's own `updated` when an older guide is added, since the guide's date will not move it.
  const servicePages: MetadataRoute.Sitemap = services.map((s) => ({
    url: abs(servicePath(s.slug)),
    lastModified: newest(UPDATED.services, s.updated, ...s.guides.map((g) => getPost(g)?.published)),
    images: photoUrls(s.photos),
  }));

  // /fleet/<slug> pages are noindex (thin spec cards), so they stay out of the sitemap.
  // A product page also shows links to drone comparisons when the drone is in the compare data.
  const shopPages: MetadataRoute.Sitemap = products.map((p) => ({
    url: abs(`/shop/${p.slug}`),
    lastModified: newest(UPDATED.shop, getCompareDrone(p.slug) ? COMPARE_UPDATED : undefined, p.updated),
    ...(p.image ? { images: [abs(p.image)] } : {}),
  }));

  // Blog: the list page changes whenever a post does, and each post lists its own photos.
  const blogLatest = newest(UPDATED.site, ...posts.map((p) => p.updated));
  const blogPages: MetadataRoute.Sitemap = [
    { url: abs(BLOG_PATH), lastModified: blogLatest },
    ...posts.map((p) => {
      const ids = [p.cover, ...p.blocks.flatMap((b) => (b.type === "photo" ? [b.id] : []))];
      const images = [...new Set(ids)]
        .map((id) => getPhoto(id)?.poster)
        .filter((src): src is string => Boolean(src))
        .map(abs);
      return { url: abs(postPath(p.slug)), lastModified: p.updated, images };
    }),
  ];

  // Drone comparisons: the hub and the popular pairs. Other pairs are noindex, so they stay out.
  const comparePages: MetadataRoute.Sitemap = [
    { url: abs(COMPARE_PATH), lastModified: newest(COMPARE_UPDATED, UPDATED.compare, UPDATED.compareHub) },
    ...POPULAR.map(([a, b]) => {
      const images = [getCompareDrone(a)?.image, getCompareDrone(b)?.image]
        .filter((src): src is string => Boolean(src))
        .map(abs);
      const [x, y] = [getCompareDrone(a), getCompareDrone(b)];
      const answered = x && y && pairAnswer(x, y) ? SHORT_ANSWERS_DATE : undefined;
      const noted = x && y ? pairNote(x, y)?.updated : undefined;
      return { url: abs(pairPath(a, b)), lastModified: newest(COMPARE_UPDATED, UPDATED.compare, answered, noted, PAIR_TITLES[`${a}-vs-${b}`]?.since), ...(images.length ? { images } : {}) };
    }),
  ];

  return [...core, ...blogPages, ...comparePages, ...servicePages, ...shopPages];
}
