import { couponAnswer, type CouponTarget } from "@/app/helpers/dashboard/couponRequests";
import {
  VENDOR_WRITE_TIMEOUT_MS,
  type VendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

/** `turned_off` holds the coupon as the server now has it. */
export type DeletedVendorCoupon =
  | { outcome: "deleted" }
  | { outcome: "turned_off"; coupon: Coupon };

export type DeleteVendorCouponResult = ActionResult<DeletedVendorCoupon, VendorWriteProblem>;

/*
  Deletes a coupon that no order refers to; the server turns any other one off
  instead (DELETE /vendor/coupons/{id}: an answer without a body means deleted).
*/
export async function deleteVendorCoupon(
  coupon: Coupon,
  { storeId, locale }: CouponTarget,
): Promise<DeleteVendorCouponResult> {
  const answer = await sendToBff({
    method: "DELETE",
    path: `/bff/vendor/coupons/${coupon.id}`,
    body: { store_id: storeId },
    locale,
    timeoutMs: VENDOR_WRITE_TIMEOUT_MS,
  });
  if (answer.kind === "ok" && answer.body === null) return { ok: true, data: { outcome: "deleted" } };
  const turnedOff = couponAnswer(answer);
  if (!turnedOff.ok) return turnedOff;
  return { ok: true, data: { outcome: "turned_off", coupon: turnedOff.data } };
}
