import { couponExample } from "@/app/helpers/dashboard/couponPreview";
import {
  couponsOfScenario,
  lastOrderOf,
  productsOfScenario,
} from "@/app/helpers/dashboard/couponSamples";
import type { CouponExample, CouponRules } from "@/app/lib/dashboard/couponTypes";

/*
  Both receipts for the form's example cart (build notes 20): the last order
  with the coupon, or else a cart made from the store's products. The page
  asks for the first one, and the form asks again while the seller types.

  SWAP POINT: send the rules, and the coupon's id when it has one, to the API,
  which answers with its own money rules. No endpoint is planned for it yet.
  The review states are in getCouponForm.ts.
*/
export async function getCouponExample(
  rules: CouponRules,
  couponId: string | null,
  scenario: string,
): Promise<CouponExample> {
  const coupon = couponsOfScenario(scenario).find((candidate) => candidate.id === couponId);
  const order = coupon ? lastOrderOf(coupon, scenario) : null;
  return couponExample(rules, order, productsOfScenario(scenario));
}
