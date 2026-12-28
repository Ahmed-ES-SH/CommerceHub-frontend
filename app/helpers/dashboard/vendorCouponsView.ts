import { couponStatuses, type CouponStatus } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The filters of the coupons page: the values the address may hold, and the
  address of each of them.
*/

export type CouponFilters = {
  status?: CouponStatus | null;
  q?: string;
  sort?: CouponSort | null;
  page?: number;
};

export type CouponSort = (typeof couponSorts)[number];
export type CouponSortKey = "used" | "ends";

export const couponSorts = ["used", "used-desc", "ends", "ends-desc"] as const;

/** The filter row: "All" first, then every status. */
export const couponFilters: (CouponStatus | null)[] = [null, ...couponStatuses];

/** A status the API does not know is no filter. */
export function knownCouponStatus(value: string): CouponStatus | null {
  return couponStatuses.find((status) => status === value) ?? null;
}

/** A sort the API does not know keeps the newest-first order. */
export function knownCouponSort(value: string): CouponSort | null {
  return couponSorts.find((sort) => sort === value) ?? null;
}

export function couponSortDirection(
  sort: CouponSort | null,
  key: CouponSortKey,
): "asc" | "desc" | "none" {
  if (sort === key) return "asc";
  if (sort === `${key}-desc`) return "desc";
  return "none";
}

/** Ascending first, then the other way, like the product columns. */
export function nextCouponSort(sort: CouponSort | null, key: CouponSortKey): CouponSort {
  return couponSortDirection(sort, key) === "asc" ? `${key}-desc` : key;
}

/** The address of a filter, search, sort or page, with nothing the API would not know. */
export function couponsHref(locale: Locale, filters: CouponFilters): string {
  return routes.vendor.coupons(locale, {
    status: filters.status ?? undefined,
    q: filters.q?.trim() || undefined,
    sort: filters.sort ?? undefined,
    page: filters.page && filters.page > 1 ? filters.page : undefined,
  });
}
