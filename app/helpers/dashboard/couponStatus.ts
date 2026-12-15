import type { Coupon, CouponStatus } from "@/app/lib/dashboard/couponTypes";

/*
  Where a coupon stands (build notes 20): the first that fits, because that is
  what the seller must change first. Both ends are exact moments, so the
  answer is the same in every time zone.
*/
export function couponStatus(
  coupon: Pick<Coupon, "is_active" | "starts_at" | "expires_at" | "usage_limit" | "used_count">,
  now: string,
): CouponStatus {
  const moment = Date.parse(now);
  if (!coupon.is_active) return "off";
  if (coupon.expires_at && moment > Date.parse(coupon.expires_at)) return "expired";
  if (coupon.usage_limit !== null && coupon.used_count >= coupon.usage_limit) return "limit_reached";
  if (coupon.starts_at && moment < Date.parse(coupon.starts_at)) return "scheduled";
  return "active";
}
