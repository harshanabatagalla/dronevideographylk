/**
 * Plain text (Markdown) view of the main public pages, for AI assistants and for anyone who wants
 * the facts without the layout. Served at /agent and /agent/<page path>, for example
 * /agent/services/wedding-drone-videography for /services/wedding-drone-videography.
 *
 * Every word comes from the same data the normal pages render: services.ts, blog posts, shop.ts,
 * business-facts.ts and the store (settings, drones, photos). So an edit, a removal or a new page
 * reaches both views in the same deploy. Nothing here is written only for machines: no hidden
 * instructions, no claims the pages do not make.
 *
 * Each text view links back to its normal page, which stays the one canonical address. The
 * normal page links here with <link rel="alternate" type="text/markdown">.
 */
import { site, buildWhatsappHref } from "@/lib/site";
import type { Drone, Footage } from "@/lib/content";
import type { SiteSettings } from "@/lib/db";
import { BOOKING_STEPS, PRICE_FACTORS, SERVICES_PATH, getService, services, servicePath } from "@/lib/services";
import { BLOG_PATH, CATEGORIES, HOME_POSTS, formatDate, getPost, getRelated, postPath, posts, type BlogPost } from "@/lib/blog";
import { SERIES, accessories, formatLkr, getProduct, getProducts, lowestPrice, windLabel, type ShopProduct } from "@/lib/shop";
import { PERMIT_PATH, RULES_PATH } from "@/lib/drone-rules";
import {
  HOME_FAQS,
  KEY_FACTS,
  NOT_STATED,
  PRICE_INTRO,
  PRODUCT_PRICE_NOTE,
  CONTACT_INTRO,
  REPLY_TIME,
  SERVICES_INTRO,
  SHOP_INTRO,
  SHOP_WHATSAPP_MESSAGE,
  SHOP_PAYMENT,
  SHOP_PRICES,
  SHOP_REGISTRATION,
  WHAT_TO_SEND,
} from "@/lib/business-facts";
import { underFiveLakhs } from "@/lib/short-answers";
import { priceAnswer, productFaqs, shopFaqs, type Answer } from "@/lib/product-answers";
import { textViewPath } from "@/lib/negotiate";

export const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";

/** What the text views need from the store. Loaded once per build by the route. */
export type AgentData = { settings: SiteSettings; drones: Drone[]; footage: Footage[]; updated: Map<string, string> };

/** Canonical path ("/services/x") to its text view ("/agent/services/x"). */
export const agentPath = textViewPath;

/** The route's catch all segments back to the canonical path. */
export function canonicalPathFromSegments(segments: string[] | undefined): string {
  return segments && segments.length ? `/${segments.join("/")}` : "/";
}

/** Every canonical path that has a text view, in the order the index lists them. */
export function agentPaths(): string[] {
  return [
    "/",
    SERVICES_PATH,
    ...services.map((s) => servicePath(s.slug)),
    "/contact",
    "/shop",
    ...getProducts().map((p) => `/shop/${p.slug}`),
    ...posts.map((p) => postPath(p.slug)),
  ];
}

const SUPPORTED = new Set(agentPaths());

export function hasAgentView(path: string): boolean {
  return SUPPORTED.has(path);
}

/** Public pages without a text view yet. The index lists them so a reader can still find them. */
const OTHER_PAGES: { path: string; title: string }[] = [
  { path: RULES_PATH, title: "Sri Lanka drone rules" },
  { path: PERMIT_PATH, title: "How to get a drone permit in Sri Lanka" },
  { path: "/locations", title: "Where we film" },
  { path: "/portfolio", title: "Portfolio" },
  { path: "/fleet", title: "Our drones" },
  { path: "/compare", title: "Compare DJI drones" },
  { path: BLOG_PATH, title: "All guides" },
  { path: "/credits", title: "Photo credits" },
];

/* ------------------------------- Helpers ------------------------------- */

/** Absolute address, written exactly like the page's own canonical tag (the home page ends in a slash). */
export const pageUrl = (path: string) => `${site.url}${path}`;
const url = pageUrl;

/** Blog markup is already Markdown. Make site links absolute so they work outside the site. */
const md = (text: string) => text.replace(/\]\(\//g, `](${site.url}/`);

const list = (items: string[]) => items.map((i) => `* ${md(i)}`).join("\n");

const cell = (text: string) => md(text).replace(/\|/g, "\\|");

function table(head: string[], rows: string[][]): string {
  return [
    `| ${head.map(cell).join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`),
  ].join("\n");
}

function doc(parts: (string | false | undefined | null)[]): string {
  return `${parts.filter(Boolean).join("\n\n").trim()}\n`;
}

function header(title: string, path: string, data: AgentData): string {
  const updated = data.updated.get(path);
  return [
    `# ${title}`,
    `This is the text view of ${url(path)}. It carries the same facts as that page, without the photos and layout. Quote and link the page, not this text view.`,
    [
      `* Page: ${url(path)}`,
      updated ? `* Updated: ${formatDate(updated)} (${updated})` : null,
      `* Business: ${site.brand} (${site.name}), ${data.settings.address}`,
    ]
      .filter(Boolean)
      .join("\n"),
  ].join("\n\n");
}

function keyFacts(): string {
  return `## Key facts\n\n${KEY_FACTS.map((f) => `* **${f.label}:** ${f.text}`).join("\n")}`;
}

function notStated(): string {
  return `## Not stated on this site\n\nAsk us before you rely on these:\n\n${list(NOT_STATED)}`;
}

function nextStep(data: AgentData, message: string): string {
  const s = data.settings;
  return [
    "## Next step",
    list([
      `WhatsApp, the fastest way to reach us: ${buildWhatsappHref(s.whatsapp, message)}`,
      `Contact form: ${url("/contact")}`,
      `Phone: ${s.phone}`,
      `Email: ${s.email}`,
    ]),
    REPLY_TIME,
  ].join("\n\n");
}

function postLink(p: BlogPost): string {
  return `[${p.title}](${url(postPath(p.slug))}): ${p.excerpt}`;
}

/* -------------------------------- Pages -------------------------------- */

function home(data: AgentData): string {
  return doc([
    header(`${site.brand}: drone videography and photography in Sri Lanka`, "/", data),
    site.description,
    keyFacts(),
    `## Services\n\n${services.map((s) => `* [${s.label}](${url(servicePath(s.slug))}): ${s.cardText}`).join("\n")}`,
    `## How booking works\n\n${BOOKING_STEPS.map((b, i) => `${i + 1}. **${b.title}.** ${b.text}`).join("\n")}`,
    `## What changes the price\n\n${PRICE_INTRO}\n\n${list(PRICE_FACTORS)}`,
    `## Questions travellers ask us\n\n${HOME_FAQS.map((f) => `### ${f.q}\n\n${md(f.a)}`).join("\n\n")}`,
    `## Latest guides\n\n${list(HOME_POSTS.map(postLink))}`,
    `## Drone shop\n\n${SHOP_PAYMENT} ${SHOP_PRICES} See ${url("/shop")}.`,
    notStated(),
    nextStep(data, data.settings.whatsappMessage),
    index(),
  ]);
}

/** List of every text view, plus the pages that do not have one yet. */
function index(): string {
  const line = (path: string, title: string) => `* [${title}](${url(path)}), text view: ${url(agentPath(path))}`;
  const groups: [string, string[]][] = [
    ["Main pages", [line("/", "Home"), line(SERVICES_PATH, "Services"), line("/contact", "Contact"), line("/shop", "Drone shop")]],
    ["Services", services.map((s) => line(servicePath(s.slug), s.title))],
    ["Drones in the shop", getProducts().map((p) => line(`/shop/${p.slug}`, `${p.name} price in Sri Lanka`))],
    ...CATEGORIES.map(
      (c): [string, string[]] => [
        `Guides: ${c.label}`,
        posts.filter((p) => p.category === c.id).map((p) => line(postPath(p.slug), p.title)),
      ],
    ),
  ];
  return [
    "## All text views",
    ...groups.map(([title, lines]) => `### ${title}\n\n${lines.join("\n")}`),
    `### Pages with no text view yet\n\n${OTHER_PAGES.map((p) => `* [${p.title}](${url(p.path)})`).join("\n")}`,
  ].join("\n\n");
}

function servicesHub(data: AgentData): string {
  return doc([
    header("Drone filming services in Sri Lanka", SERVICES_PATH, data),
    SERVICES_INTRO,
    keyFacts(),
    `## Services\n\n${services.map((s) => `### ${s.title}\n\n${s.cardText}\n\n${url(servicePath(s.slug))}`).join("\n\n")}`,
    `## How booking works\n\n${BOOKING_STEPS.map((b, i) => `${i + 1}. **${b.title}.** ${b.text}`).join("\n")}`,
    `## What changes the price\n\n${PRICE_INTRO}\n\n${list(PRICE_FACTORS)}`,
    notStated(),
    nextStep(data, "Hi! I'd like to ask about a drone shoot in Sri Lanka. My plan is: "),
  ]);
}

function service(slug: string, data: AgentData): string | null {
  const s = getService(slug);
  if (!s) return null;
  const path = servicePath(s.slug);
  const drones = s.drones.map((d) => data.drones.find((x) => x.slug === d)).filter((d): d is Drone => Boolean(d));
  const photos = s.photos.map((id) => data.footage.find((f) => f.id === id)).filter((f): f is Footage => Boolean(f));
  const guides = s.guides.map((g) => getPost(g)).filter((p): p is BlogPost => Boolean(p));
  const related = s.related.map((r) => getService(r)).filter((r) => r !== undefined);
  return doc([
    header(s.h1, path, data),
    s.description,
    keyFacts(),
    `## About this service\n\n${s.intro.join("\n\n")}`,
    ...s.sections.map((sec) =>
      [`## ${sec.heading}`, sec.body?.map(md).join("\n\n"), sec.list && list(sec.list)].filter(Boolean).join("\n\n"),
    ),
    drones.length > 0 &&
      `## The drones we use for this\n\n${drones.map((d) => `* ${d.name}: ${d.tagline}`).join("\n")}`,
    photos.length > 0 &&
      `## Photos from our portfolio\n\nOur own photos of places we film for this kind of shoot:\n\n${list(photos.map((f) => `${f.title}, ${f.location}`))}`,
    `## How booking works\n\n${BOOKING_STEPS.map((b, i) => `${i + 1}. **${b.title}.** ${b.text}`).join("\n")}`,
    `## What changes the price\n\n${PRICE_INTRO}\n\n${list(PRICE_FACTORS)}`,
    s.faqs.length > 0 && `## Questions people ask\n\n${s.faqs.map((f) => `### ${f.q}\n\n${f.a.map(md).join("\n\n")}`).join("\n\n")}`,
    guides.length > 0 && `## Guides for this shoot\n\n${list(guides.map(postLink))}`,
    related.length > 0 && `## Related services\n\n${list(related.map((r) => `[${r.title}](${url(servicePath(r.slug))})`))}`,
    notStated(),
    nextStep(data, s.message),
  ]);
}

function contact(data: AgentData): string {
  const s = data.settings;
  const socials = Object.entries(s.socials).filter(([, href]) => Boolean(href));
  return doc([
    header("Contact us about your drone shoot", "/contact", data),
    CONTACT_INTRO,
    nextStep(data, s.whatsappMessage),
    `## Based in\n\n${s.address}. We film all over the island.`,
    `## What to send us\n\n${list(WHAT_TO_SEND)}`,
    `## Buying a drone?\n\n${SHOP_PAYMENT} See drone prices in the shop: ${url("/shop")}`,
    socials.length > 0 && `## Our profiles\n\n${list(socials.map(([name, href]) => `${name}: ${href}`))}`,
    keyFacts(),
    notStated(),
  ]);
}

function priceLabel(p: ShopProduct): string {
  const from = lowestPrice(p);
  return typeof from === "number" ? `from ${formatLkr(from)}` : "price on request";
}

const answers = (items: Answer[]) => items.map((f) => `### ${f.q}\n\n${md(f.a)}`).join("\n\n");

function shop(data: AgentData): string {
  const products = getProducts();
  return doc([
    header("DJI drone prices in Sri Lanka", "/shop", data),
    SHOP_INTRO,
    `## How payment works\n\n${SHOP_PAYMENT}`,
    `## About prices\n\n${SHOP_PRICES}`,
    `## Flying in Sri Lanka\n\n${SHOP_REGISTRATION} Read the drone rules: ${url(RULES_PATH)}`,
    underFiveLakhs(),
    ...SERIES.map((series) => {
      const items = products.filter((p) => p.series === series.key);
      if (items.length === 0) return null;
      return `## ${series.label} drones\n\n${series.blurb}\n\n${table(
        ["Drone", "Released", "Price", "Page"],
        items.map((p) => [p.name + (p.discontinued ? " (no longer made)" : ""), String(p.released), priceLabel(p), url(`/shop/${p.slug}`)]),
      )}`;
    }),
    `## Batteries, propellers and tools\n\n${table(
      ["Item", "Fits", "Price"],
      accessories.map((a) => [a.name, a.fits, typeof a.lkr === "number" ? formatLkr(a.lkr) : "Price on request"]),
    )}`,
    `## Questions before you buy\n\n${answers(shopFaqs())}`,
    notStated(),
    nextStep(data, SHOP_WHATSAPP_MESSAGE),
  ]);
}

function product(slug: string, data: AgentData): string | null {
  const p = getProduct(slug);
  if (!p) return null;
  const path = `/shop/${p.slug}`;
  const series = SERIES.find((s) => s.key === p.series)?.label ?? p.series;
  const kits = (p.variants ?? []).map(
    (v) => `* **${v.label}:** ${typeof v.lkr === "number" ? formatLkr(v.lkr) : "Price on request"}. In the box: ${v.includes}.`,
  );
  return doc([
    header(`${p.name} price in Sri Lanka`, path, data),
    `${p.headline} ${series} series, released ${p.released}${p.discontinued ? ", no longer made" : ""}.`,
    `## Kits and prices\n\n${kits.join("\n")}\n\n${PRODUCT_PRICE_NOTE}`,
    `## How much is the ${p.name} in Sri Lanka?\n\n${priceAnswer(p).map(md).join("\n\n")}`,
    `## What it is good for\n\n${p.purpose}\n\nBest for: ${p.bestFor.join(", ")}.`,
    `## How it handles wind\n\n${windLabel(p)}. ${p.wind.note}`,
    `## Specs\n\n${list(p.specs.map((s) => `${s.label}: ${s.value}`))}`,
    `## Why buy the ${p.name}\n\n${list(p.benefits)}`,
    `## Common problems\n\n${list(p.issues)}`,
    `## Good to know\n\n${list([
      ...p.goodToKnow,
      `Register your drone with the Civil Aviation Authority of Sri Lanka (CAASL) before flying. Read the Sri Lanka drone rules: ${url(RULES_PATH)}`,
    ])}`,
    `## Before you fly it here\n\n${answers(productFaqs(p))}`,
    `## How to order\n\n${SHOP_PAYMENT}\n\n* Order on the page: ${url(path)}\n* Ask about price and stock on WhatsApp: ${buildWhatsappHref(
      data.settings.whatsapp,
      `Hi! I would like the price and stock for the ${p.name} (${p.variants?.[0]?.label ?? "Standard"}).`,
    )}`,
    notStated(),
  ]);
}

function blogBlock(b: BlogPost["blocks"][number]): string {
  switch (b.type) {
    case "h2":
      return `## ${b.text}`;
    case "h3":
      return `### ${b.text}`;
    case "p":
      return md(b.text);
    case "ul":
      return list(b.items);
    case "ol":
      return b.items.map((i, n) => `${n + 1}. ${md(i)}`).join("\n");
    case "photo":
      return `Photo: ${b.caption}`;
    case "note":
      return `> **${b.title}** ${md(b.text)}`;
    case "table":
      return `${b.caption}\n\n${table(b.head, b.rows)}`;
  }
}

function post(slug: string, data: AgentData): string | null {
  const p = getPost(slug);
  if (!p) return null;
  const related = getRelated(p);
  return doc([
    header(p.title, postPath(p.slug), data),
    `Published ${formatDate(p.published)}. Last updated ${formatDate(p.updated)}. Written by ${site.brand}.`,
    p.intro.map(md).join("\n\n"),
    ...p.blocks.map(blogBlock),
    p.faqs.length > 0 && `## Questions people ask\n\n${p.faqs.map((f) => `### ${f.q}\n\n${md(f.a)}`).join("\n\n")}`,
    related.length > 0 && `## Related guides\n\n${list(related.map(postLink))}`,
    keyFacts(),
    nextStep(data, p.ctaMessage),
  ]);
}

/** The Markdown for one canonical path, or null when that path has no text view. */
export function renderAgentView(path: string, data: AgentData): string | null {
  if (!hasAgentView(path)) return null;
  if (path === "/") return home(data);
  if (path === SERVICES_PATH) return servicesHub(data);
  if (path === "/contact") return contact(data);
  if (path === "/shop") return shop(data);
  const [, section, slug] = path.split("/");
  if (section === "services") return service(slug, data);
  if (section === "shop") return product(slug, data);
  if (section === "blog") return post(slug, data);
  return null;
}
