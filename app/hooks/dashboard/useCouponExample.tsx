"use client";

import { useEffect, useRef, useState } from "react";
import { getCouponExample } from "@/app/helpers/dashboard/getCouponExample";
import { useLocale } from "@/app/hooks/global/useLocale";
import type { CouponExample, CouponRules } from "@/app/lib/dashboard/couponTypes";

/** Long enough to skip the steps of a number that is still being typed. */
const TYPING_PAUSE_MS = 300;

/** `failed`: there is no example because it could not be loaded. */
type Loaded = { example: CouponExample | null; failed: boolean };

/*
  The example cart while the seller types (build notes 20). `rules` is null
  while the value isn't valid, and the last example stays until it is. An
  example that can't be loaded gives way to `failed`, so old amounts never
  stand beside new values; the next change asks again. An empty new coupon
  shows its default 10% example. `rules` must keep its identity while the
  rules stay the same.
*/
export function useCouponExample({
  initial,
  rules,
  couponId,
  empty,
}: {
  /** Null when the server could not load it. */
  initial: CouponExample | null;
  rules: CouponRules | null;
  couponId: string | null;
  empty: boolean;
}): Loaded & { isDefault: boolean } {
  const locale = useLocale();
  const [loaded, setLoaded] = useState<Loaded>({ example: initial, failed: initial === null });
  // The page came with the answer for the saved coupon.
  const answeredRules = useRef(initial ? rules : null);

  useEffect(() => {
    if (!rules || rules === answeredRules.current) return;
    let isCurrent = true;
    const timer = setTimeout(async () => {
      try {
        const next = await getCouponExample(rules, couponId, locale);
        if (!isCurrent) return;
        answeredRules.current = rules;
        setLoaded({ example: next, failed: false });
      } catch {
        if (!isCurrent) return;
        setLoaded({ example: null, failed: true });
      }
    }, TYPING_PAUSE_MS);
    return () => {
      isCurrent = false;
      clearTimeout(timer);
    };
  }, [rules, couponId, locale]);

  const shown =
    couponId === null && empty ? { example: initial, failed: initial === null } : loaded;
  return {
    ...shown,
    isDefault: couponId === null && initial !== null && shown.example === initial,
  };
}
