import type { CouponRules } from "@/app/lib/dashboard/couponTypes";

/** The rules of an example cart as the API's query. A value that is null is not sent. */
export function couponExampleQuery(rules: CouponRules, couponId: string | null): URLSearchParams {
  const query = new URLSearchParams({ type: rules.type });
  const fields = {
    amount_cents: rules.amount_cents,
    percent_bps: rules.percent_bps,
    min_subtotal_cents: rules.min_subtotal_cents,
    coupon_id: couponId,
  };
  for (const [name, value] of Object.entries(fields)) {
    if (value !== null) query.set(name, String(value));
  }
  return query;
}
