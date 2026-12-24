import { german } from "@/content/visitors/de";
import { russian } from "@/content/visitors/ru";
import { french } from "@/content/visitors/fr";
import { chinese } from "@/content/visitors/zh";
import { site } from "@/lib/site";

/**
 * One page per visitor language, for the largest markets that do not search in English
 * (SLTDA arrivals January to September 2026: China, Germany, Russia, France). Each page
 * says in its own language what we do, what the drone rules are and how to book. It states
 * that we answer in English. The facts must match the English travel service page and the
 * rules guide: change them together.
 */
export type VisitorPage = {
  /** URL segment, /de and so on. */
  path: "/de" | "/ru" | "/fr" | "/zh";
  /** Value for lang and hreflang. */
  lang: "de" | "ru" | "fr" | "zh-Hans";
  ogLocale: string;
  /** The language's name in that language, for links. */
  name: string;
  /** Breadcrumb label. */
  crumb: string;
  /** Page title without the brand. */
  title: string;
  description: string;
  h1: string;
  intro: string[];
  /** Text put into the WhatsApp message box. */
  message: string;
  bookButton: string;
  sections: {
    heading: string;
    body?: string[];
    list?: string[];
    link?: { href: string; label: string };
  }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  photosTitle: string;
  ctaTitle: string;
  ctaText: string;
  emailLabel: string;
  photos: string[];
  updated: string;
};

export const visitorPages: VisitorPage[] = [german, russian, french, chinese];

/** The English page these four stand beside. */
export const ENGLISH_EQUIVALENT = "/services/travel-drone-videography";

/** hreflang set: each language page and the English travel page point at each other. */
export const languageAlternates: Record<string, string> = {
  en: `${site.url}${ENGLISH_EQUIVALENT}`,
  ...Object.fromEntries(visitorPages.map((p) => [p.lang, `${site.url}${p.path}`])),
  "x-default": `${site.url}${ENGLISH_EQUIVALENT}`,
};
