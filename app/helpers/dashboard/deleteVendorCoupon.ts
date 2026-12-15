import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

/** `turned_off` holds the coupon as the server now has it. */
export type DeletedVendorCoupon =
  | { outcome: "deleted" }
  | { outcome: "turned_off"; coupon: Coupon };

export type DeleteVendorCouponResult = ActionResult<DeletedVendorCoupon, "NOT_FOUND" | "FAILED">;

/*
  Deletes a coupon that no order refers to; the server turns any other one
  off instead (build notes 20).

  SWAP POINT: replace the body with DELETE /vendor/coupons/{id}; a 404 becomes
  NOT_FOUND. The plan does not say yet how the API tells the two outcomes apart.
  Review states: "?mock=delete-used" (an order used it meanwhile),
  "?mock=delete-held" (an expired order still refers to it, so it has no uses),
  "?mock=delete-gone" (deleted in another window) and "?mock=delete-failed".
*/
export async function deleteVendorCoupon(
  coupon: Coupon,
  scenario: string,
): Promise<DeleteVendorCouponResult> {
  try {
    await mockLatency();
    if (scenario === "delete-failed") return { ok: false, code: "FAILED" };
    if (scenario === "delete-gone") return { ok: false, code: "NOT_FOUND" };
    if (scenario === "delete-used" || scenario === "delete-held") {
      const usedCount = scenario === "delete-used" ? 1 : 0;
      return {
        ok: true,
        data: {
          outcome: "turned_off",
          coupon: { ...coupon, is_active: false, used_count: usedCount },
        },
      };
    }
    return { ok: true, data: { outcome: "deleted" } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
