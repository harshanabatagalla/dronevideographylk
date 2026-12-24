import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { languageAlternates, type VisitorPage } from "@/lib/visitors";

/** Kept apart from visitors.ts, which the sitemap loads and which must stay free of JSX imports. */
export function visitorMetadata(page: VisitorPage): Metadata {
  const base = pageMetadata({ title: page.title, description: page.description, path: page.path });
  return {
    ...base,
    alternates: { ...base.alternates, languages: languageAlternates },
    openGraph: { ...base.openGraph, locale: page.ogLocale },
  };
}
