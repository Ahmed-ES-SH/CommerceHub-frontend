"use client";

import { useEffect, useRef, useState } from "react";
import { getCouponExample } from "@/app/helpers/dashboard/getCouponExample";
import type { CouponExample, CouponRules } from "@/app/lib/dashboard/couponTypes";

/** Long enough to skip the steps of a number that is still being typed. */
const TYPING_PAUSE_MS = 300;

/*
  The example cart while the seller types (build notes 20). `rules` is null
  while the value isn't valid, and the last correct example stays until it is.
  An empty new coupon shows its default 10% example. It must keep its identity
  while the rules stay the same.
*/
export function useCouponExample({
  initial,
  rules,
  couponId,
  empty,
  scenario,
}: {
  initial: CouponExample | null;
  rules: CouponRules | null;
  couponId: string | null;
  empty: boolean;
  scenario: string;
}): { example: CouponExample | null; isDefault: boolean } {
  const [example, setExample] = useState(initial);
  // The page came with the answer for the saved coupon.
  const answeredRules = useRef(initial ? rules : null);

  useEffect(() => {
    if (!rules || rules === answeredRules.current) return;
    let isCurrent = true;
    const timer = setTimeout(async () => {
      try {
        const next = await getCouponExample(rules, couponId, scenario);
        if (!isCurrent) return;
        answeredRules.current = rules;
        setExample(next);
      } catch {
        // No answer: the last correct example stays.
      }
    }, TYPING_PAUSE_MS);
    return () => {
      isCurrent = false;
      clearTimeout(timer);
    };
  }, [rules, couponId, scenario]);

  const shown = couponId === null && empty ? initial : example;
  return {
    example: shown,
    isDefault: couponId === null && initial !== null && shown === initial,
  };
}
