import { drones } from "./content";
import { products } from "./shop";
import { services } from "./services";
import { POPULAR, pairPath } from "./compare";
import { BLOG_PATH, postPath, posts } from "./blog";
import type { PublicPages } from "./analytics-consent";

// Static published catalog slugs only; no database, form or user-derived titles.
export const analyticsPublicPages: PublicPages = {
  "/": "Home", "/fleet": "Our drones",
  "/portfolio": "Portfolio", "/shop": "Shop",
  "/contact": "Contact", "/credits": "Photo credits",
  "/services": "Services", "/locations": "Filming locations",
  "/sri-lanka-drone-rules": "Sri Lanka drone rules",
  "/sri-lanka-drone-rules/how-to-get-a-drone-permit": "Drone permit guide",
  "/de": "Visitor page: German", "/ru": "Visitor page: Russian",
  "/fr": "Visitor page: French", "/zh": "Visitor page: Chinese",
  ...Object.fromEntries(services.map(({ slug }) => [`/services/${slug}`, `Service: ${slug.replaceAll("-", " ")}`])),
  ...Object.fromEntries(drones.map(({ slug }) => [`/fleet/${slug}`, `Drone: ${slug.replaceAll("-", " ")}`])),
  ...Object.fromEntries(products.map(({ slug }) => [`/shop/${slug}`, `Product: ${slug.replaceAll("-", " ")}`])),
  "/compare": "Compare drones",
  ...Object.fromEntries(POPULAR.map(([a, b]) => [pairPath(a, b), `Compare: ${a.replaceAll("-", " ")} vs ${b.replaceAll("-", " ")}`])),
  // The blog is where most search visitors land, so every published post is a known public page.
  [BLOG_PATH]: "Blog",
  ...Object.fromEntries(posts.map(({ slug }) => [postPath(slug), `Blog: ${slug.replaceAll("-", " ")}`])),
};
