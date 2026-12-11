/**
 * The facts a customer needs to decide whether this business suits them, in one place.
 *
 * Both views read this file: the normal pages (service sidebar, shop notes, contact page, home
 * questions) and the plain text view for AI assistants at /agent (src/lib/agent-view.ts). Change a
 * fact here and both views change together on the next deploy.
 *
 * Each fact records where it comes from, when it was last checked and what should make someone
 * check it again. Only facts the business already publishes go here. Claims that still wait for
 * the owner are listed in OWNER_TO_CONFIRM and are kept out of the key facts summary.
 *
 * Copy rules: plain English, no dashes or hyphens, no marketing filler. The same text is shown to
 * people and to AI assistants, so write it for people.
 */
import { services } from "./services";

export type BusinessFact = {
  id: string;
  /** Short label for the key facts list. */
  label: string;
  /** The fact, as shown on the page. */
  text: string;
  /** Where the fact comes from. */
  source: string;
  /** YYYY-MM-DD, the day someone last checked the fact against its source. */
  checked: string;
  /** What should make someone check it again. */
  recheck: string;
};

const CHECKED = "2026-12-11";

/** "Where we film" box on every service page. */
export const BASE_AND_AREA =
  "We are based in Colombo and film across the island, from the coasts to the hill country.";

/** "Drone permits" box on every service page. */
export const PERMIT_HELP =
  "When we fly for you, we handle the drone approval as the operator. Some places need extra letters or approvals, and a few cannot be flown.";

/** "What to send us" on the contact page and the booking box. */
export const WHAT_TO_SEND = [
  "Your travel or shoot date",
  "The place or places in Sri Lanka",
  "The type of shoot, for example a trip, wedding, hotel or property",
  "How many hours or days you need",
  "What you want in the final video or photos",
];

/** Above the price factors on /services and every service page. */
export const PRICE_INTRO = "There is no single price, because every shoot is different. These things change the price:";

/** Contact page description. */
export const REPLY_TIME = "We reply within 24 hours.";

/** Shop: how an order and payment work. Shown on /shop and the contact page. */
export const SHOP_PAYMENT =
  "Place your order and we confirm stock and delivery by WhatsApp or email. Then pay by bank transfer or cash on delivery.";

/** Shop: what the prices are. Shown on /shop. */
export const SHOP_PRICES =
  "Prices are in Sri Lankan rupees and follow the DJI distributor here. Some older models have no set price, so ask us and we will check.";

/** Under the kit chooser on every drone page. */
export const PRODUCT_PRICE_NOTE =
  "Prices follow the DJI distributor in Sri Lanka and can change. We confirm the final price and delivery before you pay. Payment is by bank transfer or cash on delivery.";

/** Shop: the rule every buyer must follow before flying. */
export const SHOP_REGISTRATION =
  "Drones must be registered with the Civil Aviation Authority of Sri Lanka (CAASL) before you fly.";

/** Cart page, above the order form. */
export const CART_PRICE_NOTE =
  "Prices in Sri Lankan rupees. We confirm stock, the final price and any delivery cost before you pay.";

/**
 * Questions on the home page. Answers use the blog markup: [text](/path) and **bold**.
 * src/components/home/HomeFaq.tsx renders them; the text view repeats them word for word.
 */
export const HOME_FAQS: { q: string; a: string }[] = [
  {
    q: "Can tourists fly drones in Sri Lanka?",
    a: "Yes, with approval. Before any outdoor flight you apply to the Civil Aviation Authority of Sri Lanka (CAASL) on its online portal, and you must follow the flying rules. Protected places need extra approval. [Read our Sri Lanka drone rules guide](/sri-lanka-drone-rules).",
  },
  {
    q: "Can you get the drone permits for my shoot?",
    a: "When we fly for you, we handle the drone approval as the operator. Hotels, venues and land owners need to give permission, usually as a short letter. Some places need extra approvals, and a few cannot be flown. We tell you early.",
  },
  {
    q: "Can I book before I arrive in Sri Lanka?",
    a: "Yes. You can book from home on WhatsApp or by email. Contact us early, because approvals are processed on working days and some places need extra time.",
  },
  {
    q: "Can I hire you for one day?",
    a: "Yes. We film half days, full days and events. Tell us what you need and we will plan the time with you.",
  },
  {
    q: "What happens if it rains on the day?",
    a: "Drones are not allowed to fly in rain, gusty wind, thunder or poor visibility. If the weather is bad, the flight has to wait, and we talk with you about another time or day.",
  },
  {
    q: "Can you film in 4K?",
    a: "Yes. All our drones film in 4K or higher. The DJI Mavic 4 Pro films in 6K, and the DJI Avata 360 films 360 degree video in 8K.",
  },
  {
    q: "Where in Sri Lanka do you film?",
    a: "We are based in Colombo and film across the island, from Sigiriya, Kandy and the tea country to the south, west and east coasts. [See our filming locations](/locations).",
  },
  {
    q: "How much does drone filming cost?",
    a: "It depends on the hours, the place, the drone, the approvals and the editing. Send us your plan and we will send you a price before you book. [See what changes the price](/services).",
  },
];

/**
 * The key facts list at the top of every text view page. Each one is already shown on the site.
 */
export const KEY_FACTS: BusinessFact[] = [
  {
    id: "what",
    label: "What we do",
    text: `Drone services in Sri Lanka: ${services.map((s) => s.label.toLowerCase()).join(", ").replace(/, ([^,]+)$/, " and $1")}. The shop sells DJI drones.`,
    source: "/services and /shop (src/lib/services.ts, src/lib/shop.ts)",
    checked: CHECKED,
    recheck: "A service or the shop is added or removed",
  },
  {
    id: "where",
    label: "Where",
    text: BASE_AND_AREA,
    source: "Service pages, contact page (settings address)",
    checked: CHECKED,
    recheck: "The base moves or the business stops travelling",
  },
  {
    id: "price",
    label: "Price for filming",
    text: "There is no single price, because every shoot is different. It depends on the hours, the place, the drone, the approvals and the editing. Send us your plan and we will send you a price before you book.",
    source: "/services, every service page and the home page questions (PRICE_FACTORS in src/lib/services.ts)",
    checked: CHECKED,
    recheck: "The business publishes prices or packages",
  },
  {
    id: "permits",
    label: "Drone approvals",
    text: `${PERMIT_HELP} Sigiriya and other archaeological sites, national parks and wildlife areas need a special approval on top of the normal drone approval, and it is not always given. Restricted areas on the official drone map need a security clearance that must be requested at least 14 days before the flight.`,
    source: "Service pages and the drone rules guide (src/lib/services.ts, src/lib/drone-rules.ts)",
    checked: CHECKED,
    recheck: "CAASL or the Ministry of Defence change the rules (see RULES_REVIEWED)",
  },
  {
    id: "weather",
    label: "Weather and daylight",
    text: "Drones may only fly in daylight, and not in rain, gusty wind or low visibility. If the weather is bad, the flight has to wait, and we talk with you about another time or day.",
    source: "Home page questions and service pages",
    checked: CHECKED,
    recheck: "The drone rules change",
  },
  {
    id: "shop",
    label: "Buying a drone",
    text: `${SHOP_PAYMENT} ${SHOP_PRICES} ${SHOP_REGISTRATION}`,
    source: "/shop and every drone page (src/app/(site)/shop/page.tsx, VariantPicker)",
    checked: CHECKED,
    recheck: "Payment methods, the price source or the registration rule change",
  },
  {
    id: "contact",
    label: "How to book",
    text: `Send your date, place and the shots you want on WhatsApp or through the contact form. ${REPLY_TIME}`,
    source: "/contact",
    checked: CHECKED,
    recheck: "The contact details or reply time change (admin settings)",
  },
];

/**
 * Things the site does not state. The text view says so plainly, so an assistant says "not
 * stated, ask them" instead of guessing.
 */
export const NOT_STATED = [
  "Deposits, cancellation and refund terms for a shoot",
  "How long editing takes and how files are delivered",
  "Delivery times and delivery costs for shop orders",
  "Warranty terms for drones bought in the shop",
];

/**
 * Claims that need the owner before they go into the key facts. They stay on the pages where they
 * already are until the owner confirms or removes them. Nothing here is rendered.
 */
export const OWNER_TO_CONFIRM = [
  {
    claim: "\"A licensed, insured pilot flies every one.\" (/fleet)",
    need: "The pilot registration or licence and the insurer, or remove the sentence.",
  },
  {
    claim: "Fleet: the store lists DJI Air 3S, Mavic 4 Pro and Avata 360; the owner's own files show Air 3, Mini 2, Mavic Air 2 and Mavic 2 Pro.",
    need: "Which drones the business owns today. Service pages promise 6K with the Mavic 4 Pro and 8K 360 with the Avata 360.",
  },
  {
    claim: "All 23 shop drones are marked in stock (inStock: true), and the 7 priced ones carry InStock in their Product markup, while the pages say stock is confirmed after you order.",
    need: "Either real stock levels, or mark them as available to order.",
  },
  {
    claim: "Cancellation, deposit and refund terms are not published.",
    need: "The terms the business actually uses, if it wants them shown.",
  },
];
