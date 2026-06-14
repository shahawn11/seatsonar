import type { NormalizedListing, Offer, SectionComparison } from "./types";

/** Default fee estimate applied when a source does NOT report all-in pricing. */
export const DEFAULT_FEE_RATE = 0.27;

/** Convert a per-ticket price to an estimated all-in price. */
export function toAllIn(priceEach: number, feesIncluded: boolean, feeRate = DEFAULT_FEE_RATE): number {
  return feesIncluded ? priceEach : round2(priceEach * (1 + feeRate));
}

/** Format a price as USD, e.g. 687 -> "$687", 687.5 -> "$687.50". */
export function formatPrice(value: number): string {
  const hasCents = Math.round(value * 100) % 100 !== 0;
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: hasCents ? 2 : 0,
    maximumFractionDigits: hasCents ? 2 : 0,
  }).format(value);
}

/**
 * Build a side-by-side comparison for one (section, rowTier, qty) bucket.
 * Takes the cheapest all-in offer per marketplace, sorts ascending, flags the best.
 */
export function buildComparison(
  listings: NormalizedListing[],
  bucket: { canonicalSection: string; rowTier?: NormalizedListing["rowTier"]; quantity: number },
  feeRate = DEFAULT_FEE_RATE,
): SectionComparison {
  const matching = listings.filter(
    (l) =>
      l.canonicalSection === bucket.canonicalSection &&
      l.quantity === bucket.quantity &&
      (bucket.rowTier === undefined || l.rowTier === bucket.rowTier),
  );

  // Cheapest all-in offer per marketplace.
  const bestByMarket = new Map<string, Offer>();
  for (const l of matching) {
    const allInEach = toAllIn(l.priceEach, l.feesIncluded, feeRate);
    const existing = bestByMarket.get(l.marketplace);
    if (!existing || allInEach < existing.allInEach) {
      bestByMarket.set(l.marketplace, {
        marketplace: l.marketplace,
        allInEach,
        feesIncluded: l.feesIncluded,
        deepLink: l.deepLink,
      });
    }
  }

  const offers = [...bestByMarket.values()].sort((a, b) => a.allInEach - b.allInEach);
  return {
    canonicalSection: bucket.canonicalSection,
    rowTier: bucket.rowTier,
    quantity: bucket.quantity,
    offers,
    bestMarketplace: offers[0]?.marketplace ?? null,
  };
}

/** Best-value score: section quality per all-in dollar. Higher is better. */
export function valueScore(allInEach: number, sectionQualityWeight: number): number {
  if (allInEach <= 0) return 0;
  return round2((sectionQualityWeight / allInEach) * 1000);
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
