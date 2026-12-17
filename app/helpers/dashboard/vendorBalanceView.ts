import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorBalanceSummary, VendorLedgerEntry, VendorLedgerType } from "@/app/lib/dashboard/vendorTypes";

/*
  What the Balance page works out for its eyes only (build notes 9): the
  address of a filter, sort or page, the days the money on hold comes off the
  hold, and the refunds behind a negative balance. No money is added up here;
  the API sends every figure.
*/

export const balanceSorts = ["date", "amount-desc", "amount"] as const;
/** "date" is oldest first; no sort is newest first. */
export type BalanceSort = (typeof balanceSorts)[number];

export type BalanceHrefOptions = {
  type?: VendorLedgerType | null;
  sort?: BalanceSort | null;
  page?: number;
};

/** The address of a filter, sort or page. A new filter or sort goes back to page 1. */
export function balanceHref(locale: Locale, options: BalanceHrefOptions, scenario: string): string {
  const path = routes.vendor.balance(locale, {
    type: options.type ?? undefined,
    sort: options.sort ?? undefined,
    page: options.page,
  });
  // The development state switch has to survive a click on a filter.
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}

export type BalanceSortLink = {
  href: string;
  direction: "asc" | "desc" | "none";
  next: "asc" | "desc";
};

export type BalanceSortLinks = { date: BalanceSortLink; amount: BalanceSortLink };

/** The Date and Amount header links for the chosen sort; a new sort starts at page 1. */
export function balanceSortLinks(
  locale: Locale,
  options: { type: VendorLedgerType | null; sort: BalanceSort | null; scenario: string },
): BalanceSortLinks {
  const hrefFor = (sort: BalanceSort | null) =>
    balanceHref(locale, { type: options.type, sort }, options.scenario);

  if (options.sort === "date") {
    return {
      date: { href: hrefFor(null), direction: "asc", next: "desc" },
      amount: { href: hrefFor("amount-desc"), direction: "none", next: "desc" },
    };
  }
  if (options.sort === "amount-desc") {
    return {
      date: { href: hrefFor("date"), direction: "none", next: "asc" },
      amount: { href: hrefFor("amount"), direction: "desc", next: "asc" },
    };
  }
  if (options.sort === "amount") {
    return {
      date: { href: hrefFor("date"), direction: "none", next: "asc" },
      amount: { href: hrefFor("amount-desc"), direction: "asc", next: "desc" },
    };
  }
  return {
    date: { href: hrefFor("date"), direction: "desc", next: "asc" },
    amount: { href: hrefFor("amount-desc"), direction: "none", next: "desc" },
  };
}

export type ReleaseDay = {
  /** The day the money becomes available; null for "Later". */
  date: string | null;
  cents: number;
};

/** The days of money on hold, then the rest as "Later". */
export function releaseDays(summary: VendorBalanceSummary): ReleaseDay[] {
  const days: ReleaseDay[] = summary.pending_days.map((day) => ({
    date: day.date,
    cents: day.amount_cents,
  }));
  if (summary.later_cents !== 0) days.push({ date: null, cents: summary.later_cents });
  return days;
}

/** The refunds that took money back after the hold: the ones behind "You owe". */
export function owedRefunds(refunds: VendorLedgerEntry[]): VendorLedgerEntry[] {
  return refunds.filter((entry) => entry.type === "refund" && entry.hold_state === "available");
}
