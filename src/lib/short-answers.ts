import { SENSORS, type CompareDrone } from "@/lib/compare";
import { formatLkr, getProduct, getProducts, lowestPrice } from "@/lib/shop";
import { COMPARE_NOTES, type CompareNote } from "@/content/compare-notes";

/**
 * Short answers to questions people search for. They are built from the shop and comparison data,
 * so a price or date change updates the sentence too.
 */

/** The day these answers first went on the site, for the sitemap. */
export const SHORT_ANSWERS_DATE = "2026-12-12";

const FIVE_LAKHS = 500_000;

const joinAnd = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/** "Which DJI drones cost under 5 lakhs?" Drones without a listed price are left out. */
export function underFiveLakhs(): string | null {
  const items = getProducts()
    .map((p) => ({ name: p.name, from: lowestPrice(p) }))
    .filter((p): p is { name: string; from: number } => p.from !== undefined && p.from < FIVE_LAKHS)
    .sort((a, b) => a.from - b.from);
  if (items.length === 0) return null;
  const list = joinAnd(items.map((p) => `the ${p.name} from ${formatLkr(p.from)}`));
  return `These DJI drones in our shop have a listed price under 5 lakhs: ${list}. Prices follow the DJI distributor here. Place your order and we confirm stock and delivery by WhatsApp or email.`;
}

function priceSentence(d: CompareDrone): string {
  const product = getProduct(d.slug);
  const from = product && lowestPrice(product);
  return from ? `The ${d.short} is in our shop from ${formatLkr(from)}.` : `For the ${d.short}, ask us for today's price.`;
}

/** The written advice for one comparison, when we have it. */
export const pairNote = (a: CompareDrone, b: CompareDrone): CompareNote | undefined =>
  COMPARE_NOTES[`${a.slug}-vs-${b.slug}`];

/**
 * A written answer for one comparison, or null when nobody has written one. Answers live in
 * src/content/compare-notes.ts. The Mini 2 and Mini 4K one is built here because it quotes live
 * shop prices.
 */
export function pairAnswer(a: CompareDrone, b: CompareDrone): string | null {
  if (a.slug !== "dji-mini-2" || b.slug !== "dji-mini-4k") return pairNote(a, b)?.answer ?? null;
  return [
    `The ${a.name} and the ${b.name} use the same body and the same size of sensor, ${SENSORS[b.sensor].label}.`,
    `The ${b.short} is newer, released in ${b.released}, with the newer ${b.link} video link and a weight of ${b.weightG} g.`,
    a.current ? "" : `The ${a.short}, released in ${a.released}, is no longer made.`,
    priceSentence(b),
    priceSentence(a),
  ]
    .filter(Boolean)
    .join(" ");
}
