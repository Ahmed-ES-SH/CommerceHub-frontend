import { couponsOfScenario, lastOrderOf } from "@/app/helpers/dashboard/couponSamples";
import { NEW_COUPON_RULES } from "@/app/helpers/dashboard/couponFormValues";
import { getCouponExample } from "@/app/helpers/dashboard/getCouponExample";
import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import { vendorStoreCard } from "@/app/helpers/dashboard/vendorIndex";
import type { CouponFormData } from "@/app/lib/dashboard/couponTypes";
import { copperKettleClock } from "@/app/lib/dashboard/mockData/copperKettleLedger";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";

export type CouponFormResult =
  | { ok: true; data: CouponFormData }
  | { ok: false; code: "NOT_FOUND" | "FAILED" };

/*
  What the coupon form starts from (build notes 20): the saved coupon, or
  nothing for a new one, and its example cart.

  SWAP POINT: one coupon by its id. The plan has only the list, and neither
  answer names the coupon's last order yet.

  Review states: "?mock=failed", "?mock=loading", "?mock=unused" (the example
  is a cart from the store), "?mock=unused-no-products" and
  "?mock=unused-high-minimum" (no example cart), "?mock=raised-minimum" (KILN10,
  cpn-6: its last order is below the new minimum), "?mock=bigger-bill"
  (SECONDS5, cpn-3: the customer pays more with the coupon), and the store's
  own "?mock=pending", "new", "rejected" and "suspended". The answers to a save
  are in saveVendorCoupon.ts.
*/
export async function getCouponForm(
  couponId: string | null,
  scenario: string,
): Promise<CouponFormResult> {
  if (await scenarioFails(scenario)) return { ok: false, code: "FAILED" };
  try {
    const now = copperKettleClock(scenario);
    const store_status = vendorState(scenario).status;
    const store_slug = vendorStoreCard().slug;
    if (couponId === null) {
      return {
        ok: true,
        data: {
          coupon: null,
          last_used_at: null,
          now,
          store_status,
          example: await getCouponExample(NEW_COUPON_RULES, null, scenario),
          store_slug,
        },
      };
    }
    const coupon = couponsOfScenario(scenario).find((candidate) => candidate.id === couponId);
    if (!coupon) return { ok: false, code: "NOT_FOUND" };
    return {
      ok: true,
      data: {
        coupon,
        last_used_at: lastOrderOf(coupon, scenario)?.placed_at ?? null,
        now,
        store_status,
        example: await getCouponExample(coupon, coupon.id, scenario),
        store_slug,
      },
    };
  } catch (error) {
    console.error(error);
    return { ok: false, code: "FAILED" };
  }
}
