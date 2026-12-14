import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorBalanceSummary, VendorLedgerEntry, VendorLedgerType } from "@/app/lib/dashboard/vendorTypes";

/*
  What the Balance page works out for its eyes only (build notes 9): the
  address of a filter, the parts of the bar and the refunds behind a negative
  balance. No money is added up here; the API sends every figure.
*/

/** The address of a filter or page. A new filter goes back to page 1. */
export function balanceHref(
  locale: Locale,
  filters: { type?: VendorLedgerType | null; page?: number },
  scenario: string,
): string {
  const path = routes.vendor.balance(locale, { type: filters.type ?? undefined, page: filters.page });
  // The development state switch has to survive a click on a filter.
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}

export type HoldPart = {
  /** The day the money becomes available; null for "Later". */
  date: string | null;
  cents: number;
  /** The share of the bar, in percent. */
  percent: number;
};

/** The days of money on hold and the rest, as the parts of the bar. */
export function holdParts(summary: VendorBalanceSummary): HoldPart[] {
  const parts: Omit<HoldPart, "percent">[] = summary.pending_days.map((day) => ({
    date: day.date,
    cents: day.amount_cents,
  }));
  if (summary.later_cents !== 0) parts.push({ date: null, cents: summary.later_cents });
  const total = parts.reduce((sum, part) => sum + part.cents, 0);
  return parts.map((part) => ({ ...part, percent: total > 0 ? (part.cents / total) * 100 : 0 }));
}

/** A day with a negative total cannot be drawn as a share of a bar (build notes 9). */
export function canDrawBar(parts: HoldPart[]): boolean {
  return parts.length > 0 && parts.every((part) => part.cents > 0);
}

/** The refunds that took money back after the hold: the ones behind "You owe". */
export function owedRefunds(refunds: VendorLedgerEntry[]): VendorLedgerEntry[] {
  return refunds.filter((entry) => entry.type === "refund" && entry.hold_state === "available");
}
