// Shared domain types — consumed by apps/web now, apps/mobile later.

export type MarketplaceKey =
  | "seatgeek"
  | "stubhub"
  | "tickpick"
  | "vividseats"
  | "ticketmaster"
  | "gametime";

/** Coarse row bucket within a section — we compare by tier, not exact row. */
export type RowTier = "front" | "mid" | "back";

/** Raw listing as returned by a marketplace adapter, before normalization. */
export interface RawListing {
  marketplace: MarketplaceKey;
  externalId?: string;
  rawSection: string;
  rowLabel?: string;
  quantity: number;
  /** Per-ticket price as reported by the source. */
  priceEach: number;
  /** True if priceEach already includes all fees (all-in). */
  feesIncluded: boolean;
  deepLink: string;
}

/** A listing after section/row normalization. */
export interface NormalizedListing extends RawListing {
  canonicalSection: string;
  rowTier?: RowTier;
}

/** A single marketplace's best offer for a (section, rowTier, qty) bucket. */
export interface Offer {
  marketplace: MarketplaceKey;
  /** All-in per-ticket price used for comparison. */
  allInEach: number;
  feesIncluded: boolean;
  deepLink: string;
}

/** The comparison result we render: offers sorted, with the best flagged. */
export interface SectionComparison {
  canonicalSection: string;
  rowTier?: RowTier;
  quantity: number;
  offers: Offer[];
  bestMarketplace: MarketplaceKey | null;
}
