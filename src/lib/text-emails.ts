/**
 * Finds email addresses inside plain text.
 *
 * Cloudflare rewrites every address it sees in a page's HTML into a script decoded link
 * ("[email protected]"). React then finds different text from the text it rendered on the
 * server and throws a hydration error (React error 418), and crawlers and readers with
 * scripts off see no address at all. Components therefore render addresses through
 * CloudflareEmailOff, and this helper says where the addresses are.
 */
const EMAIL = /([A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,})/;

export type TextPart = { value: string; email: boolean };

export function splitEmails(text: string): TextPart[] {
  // A split with one capture group puts the matches at the odd positions.
  return text
    .split(EMAIL)
    .map((value, i) => ({ value, email: i % 2 === 1 }))
    .filter((part) => part.value !== "");
}
