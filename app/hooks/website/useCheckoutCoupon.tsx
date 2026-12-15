"use client";

import { useState } from "react";
import {
  couponErrorForScenario,
  mockApplyCoupon,
  sampleCoupon,
  type AppliedCoupon,
  type CouponErrorCode,
} from "@/app/helpers/website/mockApplyCoupon";

export type CheckoutCoupon = ReturnType<typeof useCheckoutCoupon>;

/** The coupon the bag carries: the applied one, or the one of the review state. */
function couponFor(
  scenario: string,
  applied: AppliedCoupon | null,
  removed: boolean,
): AppliedCoupon | null {
  if (removed) return null;
  if (applied) return applied;
  return scenario === "coupon-applied" ? sampleCoupon : null;
}

/** The coupon of the bag: what is applied, why it was refused, and the way out. */
export function useCheckoutCoupon(request: {
  storeSlug: string;
  scenario: string;
  subtotalCents: number;
}) {
  const [applied, setApplied] = useState<AppliedCoupon | null>(null);
  const [refusal, setRefusal] = useState<CouponErrorCode | null>(null);
  const [removed, setRemoved] = useState(false);
  const [applying, setApplying] = useState(false);
  // The shopper has had their say: the error of the review state is over.
  const [touched, setTouched] = useState(false);

  /** Resolves to whether the code was accepted. */
  async function apply(code: string): Promise<boolean> {
    setTouched(true);
    setApplying(true);
    const result = await mockApplyCoupon({
      storeSlug: request.storeSlug,
      code,
      subtotalCents: request.subtotalCents,
      scenario: request.scenario,
    });
    setApplying(false);
    if (!result.ok) {
      setApplied(null);
      setRefusal(result.code);
      return false;
    }
    setRefusal(null);
    setRemoved(false);
    setApplied(result.data);
    return true;
  }

  function remove() {
    setTouched(true);
    setApplied(null);
    setRefusal(null);
    setRemoved(true);
  }

  return {
    applied: couponFor(request.scenario, applied, removed),
    error: refusal ?? (touched ? null : couponErrorForScenario(request.scenario)),
    applying,
    /** The shopper applied or removed a code here and the answer is in; never for a page that opens with a coupon. */
    answered: touched && !applying,
    apply,
    remove,
  };
}
