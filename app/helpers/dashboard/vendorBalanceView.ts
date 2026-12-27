import { orderSorts, type OrderSort } from "@/app/helpers/dashboard/vendorOrdersView";
import { pageOfAddress } from "@/app/helpers/dashboard/vendorProductsView";
import { firstValue } from "@/app/helpers/global/firstValue";
import {
  vendorLedgerTypes,
  type VendorBalanceReport,
  type VendorLedgerType,
} from "@/app/lib/dashboard/vendorTypes";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";

/*
  What the Balance page works out for its eyes only (build notes 9): the
  address of a filter, sort or page, and the days the money on hold comes off
  the hold. No money is added up here; the API sends every figure.
*/

/* The sort words of the order lists, which the API takes as they are; no sort is newest first. */
export type BalanceSort = OrderSort;

export type BalanceAddress = {
  type: VendorLedgerType | null;
  sort: BalanceSort | null;
  page: number;
};

/** The filter, sort and page the address names. A word the page doesn't know is ignored. */
export function balanceAddress(params: Record<string, string | string[] | undefined>): BalanceAddress {
  return {
    type: vendorLedgerTypes.find((type) => type === firstValue(params.type)) ?? null,
    sort: orderSorts.find((sort) => sort === firstValue(params.sort)) ?? null,
    page: pageOfAddress(firstValue(params.page)),
  };
}

export type BalanceHrefOptions = {
  type?: VendorLedgerType | null;
  sort?: BalanceSort | null;
  page?: number;
};

/** The address of a filter, sort or page. A new filter or sort goes back to page 1. */
export function balanceHref(locale: Locale, options: BalanceHrefOptions): string {
  return routes.vendor.balance(locale, {
    type: options.type ?? undefined,
    sort: options.sort ?? undefined,
    page: options.page,
  });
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
  options: Pick<BalanceAddress, "type" | "sort">,
): BalanceSortLinks {
  const hrefFor = (sort: BalanceSort | null) => balanceHref(locale, { type: options.type, sort });

  if (options.sort === "oldest") {
    return {
      date: { href: hrefFor(null), direction: "asc", next: "desc" },
      amount: { href: hrefFor("highest"), direction: "none", next: "desc" },
    };
  }
  if (options.sort === "highest") {
    return {
      date: { href: hrefFor("oldest"), direction: "none", next: "asc" },
      amount: { href: hrefFor("lowest"), direction: "desc", next: "asc" },
    };
  }
  if (options.sort === "lowest") {
    return {
      date: { href: hrefFor("oldest"), direction: "none", next: "asc" },
      amount: { href: hrefFor("highest"), direction: "asc", next: "desc" },
    };
  }
  return {
    date: { href: hrefFor("oldest"), direction: "desc", next: "asc" },
    amount: { href: hrefFor("highest"), direction: "none", next: "desc" },
  };
}

export type ReleaseDay = {
  /** The day the money becomes available; null for "Later". */
  date: string | null;
  cents: number;
};

/** The days of money on hold, then the rest as "Later". */
export function releaseDays(
  summary: Pick<VendorBalanceReport, "pending_days" | "later_cents">,
): ReleaseDay[] {
  const days: ReleaseDay[] = summary.pending_days.map((day) => ({
    date: day.date,
    cents: day.amount_cents,
  }));
  if (summary.later_cents !== 0) days.push({ date: null, cents: summary.later_cents });
  return days;
}
