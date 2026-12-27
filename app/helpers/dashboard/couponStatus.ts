import type { Coupon, CouponStatus } from "@/app/lib/dashboard/couponTypes";
import type { StoreStatus } from "@/app/lib/global/orderTypes";

/** The API cuts its times to whole seconds before it compares them. */
function wholeSecond(iso: string): number {
  return Math.floor(Date.parse(iso) / 1000);
}

/*
  Where a coupon stands (build notes 20; contracts/vendor.md, The coupon): the
  first that fits, because that is what the seller must change first. Both ends
  of the dates count, and they are exact moments, so the answer is the same in
  every time zone.
*/
export function couponStatus(
  coupon: Pick<Coupon, "is_active" | "starts_at" | "expires_at" | "usage_limit" | "used_count">,
  now: string,
): CouponStatus {
  const moment = wholeSecond(now);
  if (!coupon.is_active) return "off";
  if (coupon.expires_at && moment > wholeSecond(coupon.expires_at)) return "expired";
  if (coupon.usage_limit !== null && coupon.used_count >= coupon.usage_limit) return "limit_reached";
  if (coupon.starts_at && moment < wholeSecond(coupon.starts_at)) return "scheduled";
  return "active";
}

/** Shoppers can't use the coupons of a store that isn't approved, whatever their status. */
export function storeAwaitsApproval(status: StoreStatus): boolean {
  return status === "pending" || status === "rejected";
}
