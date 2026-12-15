import { couponsOfScenario } from "@/app/helpers/dashboard/couponSamples";
import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { Coupon, CouponSettings } from "@/app/lib/dashboard/couponTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type SaveCouponInput = {
  /** The saved coupon, or null to add a new one. */
  coupon: Coupon | null;
  code: string;
  settings: CouponSettings;
  scenario: string;
};

export type SaveCouponResult =
  | ActionResult<Coupon, "CODE_TAKEN" | "NOT_FOUND" | "FAILED">
  /** An order used the coupon while the seller was typing. */
  | { ok: false; code: "LIMIT_TOO_LOW"; used_count: number };

const USES_MEANWHILE = 2;

/** Counted from the sample and not from the form, so saving again finds the same number. */
function usesNow(coupon: Coupon, scenario: string): number {
  const sample = couponsOfScenario(scenario).find((other) => other.id === coupon.id);
  return sample && scenario === "save-used" ? sample.used_count + USES_MEANWHILE : coupon.used_count;
}

/*
  Adds a coupon or saves the changes to one (build notes 20).

  SWAP POINT: a new coupon is a POST to /vendor/coupons; a saved one is a PATCH
  to /vendor/coupons/{id} with every setting except `type`, which can't change.
  A 404 becomes NOT_FOUND. A code the store already has is refused in every
  state, so KILN10 shows that message. Review states: "?mock=code-taken" (any
  code), "?mock=save-used" (two more orders used it: a limit below the new
  number is refused), "?mock=save-gone" (deleted in another window) and
  "?mock=save-failed".
*/
export async function saveVendorCoupon({
  coupon,
  code,
  settings,
  scenario,
}: SaveCouponInput): Promise<SaveCouponResult> {
  try {
    await mockLatency();
    if (scenario === "save-failed") return { ok: false, code: "FAILED" };
    if (!coupon) {
      const taken = couponsOfScenario(scenario).some((other) => other.code === code);
      if (taken || scenario === "code-taken") return { ok: false, code: "CODE_TAKEN" };
      return { ok: true, data: { ...settings, id: `local-${code}`, code, used_count: 0 } };
    }
    if (scenario === "save-gone") return { ok: false, code: "NOT_FOUND" };
    const usedCount = usesNow(coupon, scenario);
    if (settings.usage_limit !== null && settings.usage_limit < usedCount) {
      return { ok: false, code: "LIMIT_TOO_LOW", used_count: usedCount };
    }
    return { ok: true, data: { ...coupon, ...settings, used_count: usedCount } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
