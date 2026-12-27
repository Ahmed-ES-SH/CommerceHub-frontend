import { dayOfMoment, firstMomentOf, isDay, lastMomentOf } from "@/app/helpers/dashboard/couponDays";
import {
  isAmountAboveZero,
  MAX_COUPON_CENTS,
  MAX_PERCENT_BPS,
  readPercentBps,
  readUsageLimit,
} from "@/app/helpers/dashboard/couponFormInput";
import type { CouponFormSaved, CouponFormValues } from "@/app/lib/dashboard/couponFormSchema";
import type { Coupon, CouponDiscount, CouponRules } from "@/app/lib/dashboard/couponTypes";

/*
  Between the saved coupon and the form's fields. A date starts as null, "the
  saved day", because the server prepares the page in another time zone than
  the browser's; a date nobody touched then is no change, and is sent back
  exactly as it was.
*/

/** What the form starts from; without a coupon, a new one that is switched on. */
export function couponFormDefaults(coupon: Coupon | null): CouponFormValues {
  return {
    code: coupon?.code ?? "",
    type: coupon?.type ?? "percentage",
    percent: coupon?.type === "percentage" ? String(coupon.percent_bps / 100) : "",
    amountCents: coupon?.amount_cents ?? null,
    minSubtotalCents: coupon?.min_subtotal_cents ?? null,
    startDay: null,
    endDay: null,
    usageLimit: coupon?.usage_limit ? String(coupon.usage_limit) : "",
    isActive: coupon?.is_active ?? true,
  };
}

/** What the schema compares the fields with. */
export function couponFormSaved(coupon: Coupon | null, timeZone: string): CouponFormSaved {
  return {
    isNew: coupon === null,
    usedCount: coupon?.used_count ?? 0,
    startDay: coupon?.starts_at ? dayOfMoment(coupon.starts_at, timeZone) : "",
    endDay: coupon?.expires_at ? dayOfMoment(coupon.expires_at, timeZone) : "",
  };
}

type RuleValues = Pick<CouponFormValues, "type" | "percent" | "amountCents" | "minSubtotalCents">;

/** The example a new coupon shows before the seller types a value: 10% off. */
export const NEW_COUPON_RULES = {
  type: "percentage",
  percent_bps: 1000,
  amount_cents: null,
  min_subtotal_cents: null,
} satisfies CouponRules;

/** The discount as the fields stand, or null while the value isn't valid. */
export function couponDiscountOf({ type, percent, amountCents }: RuleValues): CouponDiscount | null {
  if (type === "fixed") {
    return isAmountAboveZero(amountCents) && amountCents <= MAX_COUPON_CENTS
      ? { type, amount_cents: amountCents, percent_bps: null }
      : null;
  }
  const bps = readPercentBps(percent);
  return bps === null ? null : { type, percent_bps: bps, amount_cents: null };
}

/** What the example cart needs, or null while the value or the minimum isn't valid. */
export function couponRulesOf(values: RuleValues): CouponRules | null {
  const discount = couponDiscountOf(values);
  const minimum = values.minSubtotalCents;
  if (!discount || Number.isNaN(minimum) || (minimum ?? 0) > MAX_COUPON_CENTS) return null;
  return { ...discount, min_subtotal_cents: minimum };
}

/** True while the value field is empty (not merely invalid). */
export function couponValueEmpty(values: Pick<RuleValues, "type" | "percent" | "amountCents">): boolean {
  return values.type === "fixed" ? values.amountCents === null : values.percent.trim() === "";
}

/** The moments the coupon starts and ends; a day that isn't filled in yet counts as no date. */
function couponMomentsOf(
  { startDay, endDay }: Pick<CouponFormValues, "startDay" | "endDay">,
  coupon: Coupon | null,
): Pick<Coupon, "starts_at" | "expires_at"> {
  const moment = (day: string | null, saved: string | null, momentOf: (day: string) => string) => {
    if (day === null) return saved;
    return isDay(day) ? momentOf(day) : null;
  };
  return {
    starts_at: moment(startDay, coupon?.starts_at ?? null, firstMomentOf),
    expires_at: moment(endDay, coupon?.expires_at ?? null, lastMomentOf),
  };
}

/** Everything but the discount, as the form stands. A limit that isn't valid yet counts as none. */
export function couponTimingOf(values: CouponFormValues, coupon: Coupon | null) {
  const limit = readUsageLimit(values.usageLimit);
  return {
    ...couponMomentsOf(values, coupon),
    usage_limit: Number.isNaN(limit) ? null : limit,
    is_active: values.isActive,
  };
}

/**
  What the API is sent: every field of a new coupon, and of a saved one only
  what the seller changed, never its code or type. A date nobody touched is
  never sent again: its day was read in this browser's time zone, so sending it
  could move it. Null while the value or the minimum isn't valid.
*/
export function couponRequestBody(values: CouponFormValues, coupon: Coupon | null) {
  const rules = couponRulesOf(values);
  if (!rules) return null;
  const { starts_at, expires_at, ...settings } = couponTimingOf(values, coupon);
  if (!coupon) return { code: values.code, ...rules, starts_at, expires_at, ...settings };

  const comparable = {
    amount_cents: rules.amount_cents,
    percent_bps: rules.percent_bps,
    min_subtotal_cents: rules.min_subtotal_cents,
    ...settings,
  };
  const changed = Object.entries(comparable).filter(
    ([name, value]) => coupon[name as keyof typeof comparable] !== value,
  );
  return {
    ...Object.fromEntries(changed),
    ...(values.startDay !== null && { starts_at }),
    ...(values.endDay !== null && { expires_at }),
  };
}

/** True when some cart that the coupon accepts costs nothing but the shipping. */
export function coversWholeCart(rules: CouponRules): boolean {
  if (rules.type === "percentage") return rules.percent_bps === MAX_PERCENT_BPS;
  return (rules.min_subtotal_cents ?? 0) <= rules.amount_cents;
}
