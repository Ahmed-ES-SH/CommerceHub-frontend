import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import type { Coupon, CouponStatus, VendorCouponList } from "@/app/lib/dashboard/couponTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  What the coupons page does with its list: the address of a page, and the
  list after the seller turned a coupon on or off or deleted it.
*/

/** By id: the coupon as it is now, or null once it is deleted. */
export type CouponChanges = Record<string, Coupon | null>;

/** The address of a page. The development state switch survives the click. */
export function couponsHref(locale: Locale, page: number, scenario: string): string {
  const path = routes.vendor.coupons(locale, page);
  if (scenario === "normal") return path;
  return `${path}${path.includes("?") ? "&" : "?"}mock=${encodeURIComponent(scenario)}`;
}

/**
  The list as the seller has changed it. The numbers cover every page, so a
  change moves its coupon from one number to the other instead of counting
  the rows again.
*/
export function applyCouponChanges(
  list: VendorCouponList,
  changes: CouponChanges,
): {
  items: Coupon[];
  counts: Record<CouponStatus, number>;
  total: number;
  newestActive: Coupon | null;
} {
  const isActive = (coupon: Coupon) => couponStatus(coupon, list.now) === "active";
  const asChanged = (coupon: Coupon) => (coupon.id in changes ? changes[coupon.id] : coupon);
  const counts = { ...list.counts };
  let total = list.meta.total;
  const items: Coupon[] = [];

  for (const coupon of list.data) {
    const now = asChanged(coupon);
    counts[couponStatus(coupon, list.now)] -= 1;
    if (!now) {
      total -= 1;
      continue;
    }
    counts[couponStatus(now, list.now)] += 1;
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

  return { items, counts, total, newestActive };
}
