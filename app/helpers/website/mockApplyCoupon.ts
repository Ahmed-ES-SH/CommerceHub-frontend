import type { ActionResult } from "@/app/lib/global/actionResult";

/*
  The coupon of the checkout page (build notes 3).

  SWAP POINT: replace this sample coupon with POST /stores/{storeSlug}/coupons/apply.
*/

export type CouponErrorCode = "INVALID" | "EXPIRED" | "MINIMUM" | "USED" | "LIMIT";

export type AppliedCoupon = {
  /** The code the shopper typed, in capitals. */
  code: string;
  /** The discount in percent: 10 means a tenth off. */
  percent: number;
};

export type ApplyCouponResult = ActionResult<AppliedCoupon, CouponErrorCode>;

/** The sample code of the review states: a tenth off. */
export const sampleCoupon: AppliedCoupon = { code: "KILN10", percent: 10 };

/** The subtotal the sample coupon asks for. */
export const sampleCouponMinimumCents = 5000;

/** The store the sample coupon belongs to; another store refuses the code. */
const sampleCouponStore = "copper-kettle";

/** The review state that shows each error, so every one of them can be seen. */
const SCENARIO_ERRORS: Record<string, CouponErrorCode> = {
  "coupon-invalid": "INVALID",
  "coupon-expired": "EXPIRED",
  "coupon-minimum": "MINIMUM",
  "coupon-used": "USED",
  "coupon-limit": "LIMIT",
};

/** The error a scenario shows, or null when it shows none. */
export function couponErrorForScenario(scenario: string): CouponErrorCode | null {
  return SCENARIO_ERRORS[scenario] ?? null;
}

/** Whether the coupon field is part of the scenario, so it can be reviewed. */
export function showsCoupon(scenario: string): boolean {
  return scenario === "coupon" || scenario === "coupon-applied" || couponErrorForScenario(scenario) !== null;
}

export async function mockApplyCoupon(request: {
  storeSlug: string;
  code: string;
  subtotalCents: number;
  scenario: string;
}): Promise<ApplyCouponResult> {
  await new Promise((resolve) => setTimeout(resolve, 400));

  const forced = couponErrorForScenario(request.scenario);
  if (forced) return { ok: false, code: forced };
  if (request.storeSlug !== sampleCouponStore) return { ok: false, code: "INVALID" };
  if (request.code.trim().toUpperCase() !== sampleCoupon.code) {
    return { ok: false, code: "INVALID" };
  }
  if (request.subtotalCents < sampleCouponMinimumCents) {
    return { ok: false, code: "MINIMUM" };
  }
  return { ok: true, data: sampleCoupon };
}
