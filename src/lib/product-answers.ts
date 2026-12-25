/**
 * Plain answers to what people ask before they buy a drone here: the price, the papers, the flight
 * time and the choices close to it. Built from the shop and comparison data, so a new price or a
 * discontinued model changes the sentence too. The product pages, the shop page and the text view
 * at /agent all read this file.
 *
 * Text uses the blog markup: [text](/path) and **bold**. No dashes or hyphens. Never says a drone
 * is available: stock is confirmed after an order.
 */
import { RULES_PATH } from "@/lib/drone-rules";
import { INSURANCE_GUIDE, formatCover, minimumCoverLkr } from "@/lib/drone-cover";
import { getCompareDrone, score } from "@/lib/compare";
import { formatLkr, getProducts, lowestPrice, type ShopProduct, type Variant } from "@/lib/shop";

export type Answer = { q: string; a: string };

const LICENCE_GUIDE = "/blog/do-you-need-a-drone-licence-in-sri-lanka";
const BUYING_GUIDE = "/blog/buying-a-drone-in-sri-lanka";
const UNDER_250_GUIDE = "/blog/flying-a-drone-under-250g-in-sri-lanka";

const joinAnd = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const spec = (p: ShopProduct, label: string) => p.specs.find((s) => s.label === label)?.value ?? "";

/** Takeoff weight in grams: DJI's figure when we compare the drone, else the shop's own spec line. */
export function weightOf(p: ShopProduct): number {
  const known = getCompareDrone(p.slug)?.weightG;
  if (known) return known;
  const m = /([\d,.]+)\s*g/.exec(spec(p, "Weight"));
  if (!m) throw new Error(`${p.slug} has no weight`);
  return Number(m[1].replace(/,/g, ""));
}

const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

/** Drones we sell but do not compare, and the compared drone closest to each. */
const STAND_IN: Record<string, string> = {
  "dji-mavic-mini": "dji-mini-se",
  "dji-mavic-3-cine": "dji-mavic-3",
  "dji-mavic-3-pro-cine": "dji-mavic-3-pro",
};

function totalScore(p: ShopProduct): number {
  const d = getCompareDrone(p.slug) ?? getCompareDrone(STAND_IN[p.slug] ?? "");
  return d ? score(d) : 0;
}

/**
 * Up to two drones with a listed price that score at least as well: the same series first, then
 * the closest score. A goggle drone only ever leads to another goggle drone.
 */
export function pricedAlternatives(p: ShopProduct, n = 2): ShopProduct[] {
  const own = totalScore(p);
  return getProducts()
    .filter((o) => o.slug !== p.slug && lowestPrice(o) !== undefined)
    .filter((o) => (o.series === "FPV" || p.series === "FPV" ? o.series === p.series : totalScore(o) >= own))
    .sort((a, b) => Number(b.series === p.series) - Number(a.series === p.series) || totalScore(a) - totalScore(b))
    .slice(0, n);
}

/** The answer under "How much is the DJI Mini 4 Pro in Sri Lanka?", as short paragraphs. */
export function priceAnswer(p: ShopProduct): string[] {
  const priced = (p.variants ?? []).filter((v) => typeof v.lkr === "number");
  const unpriced = (p.variants ?? []).filter((v) => typeof v.lkr !== "number");
  if (priced.length) {
    const out =
      priced.length === 1
        ? priced.map(
            (v) =>
              `The ${p.name} costs **${formatLkr(v.lkr as number)}** in our shop as the ${v.label}. In the box: ${lowerFirst(v.includes)}. The price includes import duty and all taxes.`,
          )
        : [
            `The ${p.name} costs from **${formatLkr(lowestPrice(p) as number)}** in our shop. The price depends on the kit, and it includes import duty and all taxes.`,
            ...[...priced]
              .sort((a, b) => (a.lkr as number) - (b.lkr as number))
              .map((v) => `**${v.label}: ${formatLkr(v.lkr as number)}.** In the box: ${lowerFirst(v.includes)}.`),
          ];
    if (!unpriced.length) out.push("Ask us about stock before you choose. We confirm the final price and delivery before you pay.");
    if (unpriced.length) {
      out.push(
        `The ${joinAnd(unpriced.map((v) => v.label))} kit has no set price, so ask us and we will check it for you. We confirm the final price and delivery before you pay.`,
      );
    }
    return out;
  }
  const near = pricedAlternatives(p);
  return [
    `We do not list a set rupee price for the ${p.name}. Ask us on WhatsApp and we will check today's price and stock before you decide.${
      p.discontinued ? " DJI no longer makes it, so ask about stock first." : ""
    }`,
    ...(near.length
      ? [
          `If you want a drone with a listed price, look at ${joinAnd(
            near.map((o) => `the [${o.name}](/shop/${o.slug}) from ${formatLkr(lowestPrice(o) as number)}`),
          )}.`,
        ]
      : []),
  ];
}

/** True for a kit that comes with Plus batteries, which take a small drone to 250 g or more. */
export const hasPlusBatteries = (p: ShopProduct, v: Variant) =>
  Boolean(getCompareDrone(p.slug)?.plusOver250) && /Plus batter/.test(v.includes);

/** The listed kit that comes with Plus batteries, when there is one. */
export const plusBatteryKit = (p: ShopProduct) =>
  p.variants?.find((v) => typeof v.lkr === "number" && hasPlusBatteries(p, v));

/** Questions on every product page. */
export function productFaqs(p: ShopProduct): Answer[] {
  const w = weightOf(p);
  const cover = minimumCoverLkr(w);
  const plus = getCompareDrone(p.slug)?.plusOver250;
  const flight = spec(p, "Flight time");
  const plusKit = plusBatteryKit(p);
  const out: Answer[] = [
    {
      q: `Does the ${p.name} need insurance in Sri Lanka?`,
      a: cover
        ? `Yes. It weighs ${w.toLocaleString("en-US")} g, and every drone of 250 g or more needs public liability insurance here. The minimum cover CAASL lists for this weight is ${formatCover(cover)}. That is the cover, not the price of the policy. Read our [drone insurance guide](${INSURANCE_GUIDE}).`
        : `Not with its standard battery, because it weighs under 250 g.${
            plus ? " With the bigger Plus battery it weighs 250 g or more, and then it does." : ""
          }${plusKit ? ` The ${plusKit.label} comes with Plus batteries, so plan for insurance with that kit.` : ""} It still has to be registered. Read [what changes under 250 g](${UNDER_250_GUIDE}).`,
    },
    {
      q: `What papers do I need before I fly the ${p.name}?`,
      a: `Register the drone and yourself with the Civil Aviation Authority of Sri Lanka (CAASL), pass its online exam for the Flyer ID, and get approval for each outdoor flight. Start with [which papers you need](${LICENCE_GUIDE}) and the [Sri Lanka drone rules](${RULES_PATH}).`,
    },
    {
      q: `How long does the ${p.name} fly on one battery?`,
      a: `${flight}. That is the figure from DJI, with no wind. In real use plan on about three quarters of it, because you land with charge to spare.`,
    },
  ];
  if (p.discontinued) {
    out.push({
      q: `Is the ${p.name} still made?`,
      a: `No, DJI has stopped making it. Batteries and parts get harder to find for older models, so ask how old the batteries are before you pay. Our guide to [buying a drone in Sri Lanka](${BUYING_GUIDE}) covers the papers a buyer should ask for.`,
    });
  }
  return out;
}

export type PricedKit = { p: ShopProduct; v: Variant & { lkr: number } };

/** Every kit with a listed price, cheapest first. */
export const pricedKits = (all: ShopProduct[]): PricedKit[] =>
  all
    .flatMap((p) => (p.variants ?? []).map((v) => ({ p, v })))
    .filter((k): k is PricedKit => typeof k.v.lkr === "number")
    .sort((a, b) => a.v.lkr - b.v.lkr);

/** Questions on the shop page. */
export function shopFaqs(): Answer[] {
  const all = getProducts();
  const kits = pricedKits(all);
  const out: Answer[] = [];
  if (kits.length) {
    // "Fly More Combo (RC 2)" becomes "Fly More Combo, RC 2", so there are no brackets inside brackets.
    const kit = (v: Variant) => v.label.replace(/ \((.+)\)$/, ", $1");
    const say = ({ p, v }: PricedKit) => `${formatLkr(v.lkr)} for the [${p.name}](/shop/${p.slug}) (${kit(v)})`;
    out.push({
      q: "How much does a DJI drone cost in Sri Lanka?",
      a: `In our shop the listed prices run from ${say(kits[0])} to ${say(kits[kits.length - 1])}. They include import duty and all taxes. Models without a listed price are on request.`,
    });
  }
  const light = all.filter((p) => !p.discontinued && minimumCoverLkr(weightOf(p)) === null);
  out.push(
    {
      q: "Which DJI drone should a beginner buy?",
      a: "The [DJI Mini 4K](/shop/dji-mini-4k) is made for beginners and travellers who want 4K video without paying for extra features. If you worry about crashing, look at the [DJI Lito 1](/shop/dji-lito-1), which sees obstacles on every side and is made for a first drone. The [DJI Mini 4 Pro](/shop/dji-mini-4-pro) sees them too and has a bigger camera sensor. You can put any two side by side in our [drone comparison](/compare).",
    },
    {
      q: "Which of these drones can I fly without insurance?",
      a: `The ones under 250 g with their standard battery. Of the models DJI still makes, that is ${joinAnd(light.map((p) => `the ${p.name}`))}. Every drone with a camera must still be registered. Read [what changes under 250 g](${UNDER_250_GUIDE}).`,
    },
    {
      q: "Is the Fly More Combo worth the extra money?",
      a: "For travel and paid work, yes in most cases. One battery gives you about half an hour in the air on a Mini, and under 20 minutes on a Neo. The combo adds spare batteries, a charging hub and a bag, so you can film a whole morning without going back to charge.",
    },
    {
      q: "Can I bring in a drone myself instead?",
      a: `Yes, but a drone that stays in Sri Lanka needs import approvals before it arrives. Read our guide to [buying a drone in Sri Lanka](${BUYING_GUIDE}) for the steps.`,
    },
  );
  return out;
}
