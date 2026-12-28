import { couponExampleQuery } from "@/app/helpers/dashboard/couponExampleQuery";
import { toCouponExample } from "@/app/helpers/dashboard/vendorCouponMappers";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { CouponExample, CouponRules } from "@/app/lib/dashboard/couponTypes";
import { apiCouponExampleAnswerSchema } from "@/app/lib/dashboard/vendorCouponSchemas";
import type { Locale } from "@/app/lib/global/locales";

/* Longer than /bff gives Laravel, so /bff's own answer arrives first. */
const TIMEOUT_MS = 15_000;

/*
  Both receipts for the form's example cart (build notes 20), from the browser:
  the form asks again while the seller types. The page's first example is read
  on the server (getCouponForm.ts). Throws when there is no usable answer.
*/
export async function getCouponExample(
  rules: CouponRules,
  couponId: string | null,
  locale: Locale,
): Promise<CouponExample> {
  const path = `/bff/vendor/coupons/example?${couponExampleQuery(rules, couponId)}` as const;
  const answer = await sendToBff({ method: "GET", path, locale, timeoutMs: TIMEOUT_MS });
  if (answer.kind !== "ok") throw new Error("The example cart could not be read");
  return toCouponExample(apiCouponExampleAnswerSchema.parse(answer.body).data);
}
