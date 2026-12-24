/**
 * The minimum third party insurance cover CAASL lists by drone weight, for the weights we sell and
 * compare. Source: https://www.caa.lk/en/drones, page dated 2 December 2026, read 25 December 2026.
 * The insurance guide (src/content/blog/drone-insurance-in-sri-lanka.ts) shows the full table.
 * The flying standard asks for insurance from 250 g, so 250 g exactly counts as needing cover here.
 */
export const INSURANCE_GUIDE = "/blog/drone-insurance-in-sri-lanka";

export function minimumCoverLkr(weightG: number): number | null {
  if (weightG < 250) return null;
  return weightG <= 900 ? 100_000 : 400_000;
}

/** "LKR 100,000". */
export const formatCover = (lkr: number) => `LKR ${lkr.toLocaleString("en-US")}`;
