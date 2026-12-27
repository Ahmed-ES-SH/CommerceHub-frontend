import { couponAnswer, type CouponTarget } from "@/app/helpers/dashboard/couponRequests";
import {
  VENDOR_WRITE_TIMEOUT_MS,
  type VendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type SetVendorCouponActiveResult = ActionResult<Coupon, VendorWriteProblem>;

/* Turns a coupon on or off (PATCH /vendor/coupons/{id}). Orders that already use it keep their discount. */
export async function setVendorCouponActive(
  coupon: Coupon,
  isActive: boolean,
  { storeId, locale }: CouponTarget,
): Promise<SetVendorCouponActiveResult> {
  const answer = await sendToBff({
    method: "PATCH",
    path: `/bff/vendor/coupons/${coupon.id}`,
    body: { is_active: isActive, store_id: storeId },
    locale,
    timeoutMs: VENDOR_WRITE_TIMEOUT_MS,
  });
  return couponAnswer(answer);
}
