import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type SetVendorCouponActiveResult = ActionResult<Coupon, "FAILED">;

/*
  Turns a coupon on or off (build notes 20). Orders that already use it keep
  their discount.

  SWAP POINT: replace the body with PATCH /vendor/coupons/{id} sending
  { is_active }. Review state: "?mock=toggle-failed".
*/
export async function setVendorCouponActive(
  coupon: Coupon,
  isActive: boolean,
  scenario: string,
): Promise<SetVendorCouponActiveResult> {
  try {
    await mockLatency();
    if (scenario === "toggle-failed") return { ok: false, code: "FAILED" };
    return { ok: true, data: { ...coupon, is_active: isActive } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
