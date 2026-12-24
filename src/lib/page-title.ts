/** Google shows about 60 characters of a title. */
export const MAX_TITLE_WITH_BRAND = 62;

/**
 * The text of a page's <title>. The brand follows the page's own words after a bar. When the
 * brand would push the title past what Google shows, the brand goes, so it is the brand that
 * gets cut and never the end of the page's own title. The home page is only its own title.
 */
export function fullPageTitle(title: string, brand: string, path: string): string {
  if (path === "/") return title;
  const withBrand = `${title} | ${brand}`;
  return withBrand.length > MAX_TITLE_WITH_BRAND ? title : withBrand;
}
