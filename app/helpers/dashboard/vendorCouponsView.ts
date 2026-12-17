import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import { couponStatuses, type Coupon, type CouponStatus, type VendorCouponList } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  What the coupons page does with its list: the address of a filter, search,
  sort or page, and the list after the seller changed a coupon.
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

function compareEnds(first: Coupon, second: Coupon, sign: number): number {
  if (first.expires_at === null && second.expires_at === null) return 0;
  if (first.expires_at === null) return 1;
  if (second.expires_at === null) return -1;
  return (Date.parse(first.expires_at) - Date.parse(second.expires_at)) * sign;
}

export function sortedCoupons(coupons: Coupon[], sort: CouponSort | null): Coupon[] {
  if (!sort) return coupons;
  const sign = sort.endsWith("-desc") ? -1 : 1;
  return [...coupons].sort((first, second) =>
    sort.startsWith("used")
      ? (first.used_count - second.used_count) * sign
      : compareEnds(first, second, sign),
  );
}

/** The address's query, with nothing the API would not know. */
export function couponsAddress(filters: CouponFilters) {
  const q = filters.q?.trim();
  return {
    status: filters.status ?? undefined,
    q: q || undefined,
    sort: filters.sort ?? undefined,
    page: filters.page && filters.page > 1 ? filters.page : undefined,
  };
}

/** The address of a filter, search, sort or page. The development state switch survives the click. */
export function couponsHref(locale: Locale, filters: CouponFilters, scenario: string): string {
  const path = routes.vendor.coupons(locale, couponsAddress(filters));
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}

/** By id: the coupon as it is now, or null once it is deleted. */
export type CouponChanges = Record<string, Coupon | null>;

/**
  The list as the seller has changed it. The numbers cover every page, so a
  change moves its coupon from one number to the other instead of counting
  the rows again. A changed coupon stays on the page; a deleted one leaves it
  and lowers the store's total too.
*/
export function applyCouponChanges(
  list: VendorCouponList,
  changes: CouponChanges,
): {
  items: Coupon[];
  counts: Record<CouponStatus, number>;
  totalAll: number;
  newestActive: Coupon | null;
} {
  const isActive = (coupon: Coupon) => couponStatus(coupon, list.now) === "active";
  const asChanged = (coupon: Coupon) => (coupon.id in changes ? changes[coupon.id] : coupon);
  const counts = { ...list.counts };
  let totalAll = list.total_all;
  const items: Coupon[] = [];

  for (const coupon of list.data) {
    const now = asChanged(coupon);
    if (!now) {
      counts[couponStatus(coupon, list.now)] -= 1;
      totalAll -= 1;
      continue;
    }
    if (coupon.id in changes) {
      counts[couponStatus(coupon, list.now)] -= 1;
      counts[couponStatus(now, list.now)] += 1;
    }
    items.push(now);
  }

  // The first page holds the newest coupons. On a later page the server's
  // answer is newer than any row, as long as it is still active.
  const onThisPage = items.find(isActive) ?? null;
  const fromServer = list.newest_active && asChanged(list.newest_active);
  const serverStillActive = fromServer && isActive(fromServer) ? fromServer : null;
  const newestActive =
    list.meta.current_page === 1
      ? (onThisPage ?? serverStillActive)
      : (serverStillActive ?? onThisPage);

  return { items, counts, totalAll, newestActive };
}
