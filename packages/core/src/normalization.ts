import type { RowTier } from "./types";

/**
 * Normalize a marketplace's raw section label to a canonical form.
 * Strips "Section"/"Sec"/"Sec." prefixes and surrounding noise, collapses
 * whitespace, uppercases, and zero-strips leading zeros on purely numeric labels.
 *
 * Examples: "Sec 213" -> "213", "Section 213" -> "213", "C213" -> "C213",
 *           "  floor a " -> "FLOOR A", "013" -> "13".
 */
export function normalizeSection(raw: string): string {
  if (!raw) return "";
  let s = raw.trim().replace(/\s+/g, " ");
  s = s.replace(/^sec(tion)?\.?\s*/i, "");
  s = s.toUpperCase().trim();
  // If the remaining label is purely numeric, drop leading zeros.
  if (/^\d+$/.test(s)) s = String(parseInt(s, 10));
  return s;
}

/**
 * Bucket a row label into a coarse tier given the section's known row range.
 * Rows may be numeric ("12") or alpha ("M"); alpha rows are mapped A=1, B=2, ...
 * Falls back to undefined when the row can't be parsed.
 */
export function rowTier(
  rowLabel: string | undefined,
  opts: { maxRow?: number } = {},
): RowTier | undefined {
  if (!rowLabel) return undefined;
  const label = rowLabel.trim().toUpperCase();

  let rowNum: number | undefined;
  if (/^\d+$/.test(label)) {
    rowNum = parseInt(label, 10);
  } else if (/^[A-Z]{1,2}$/.test(label)) {
    // A=1 ... Z=26, AA=27 ...
    rowNum = label
      .split("")
      .reduce((acc, ch) => acc * 26 + (ch.charCodeAt(0) - 64), 0);
  }
  if (rowNum === undefined) return undefined;

  const maxRow = opts.maxRow ?? 30;
  const third = Math.max(1, Math.ceil(maxRow / 3));
  if (rowNum <= third) return "front";
  if (rowNum <= third * 2) return "mid";
  return "back";
}
