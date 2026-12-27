import { toCoupon } from "@/app/helpers/dashboard/vendorCouponMappers";
import {
  vendorWriteProblem,
  type VendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import type { BffAnswer } from "@/app/helpers/global/sendToBff";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import { apiVendorCouponAnswerSchema } from "@/app/lib/dashboard/vendorCouponSchemas";
import type { ActionResult } from "@/app/lib/global/actionResult";
import type { Locale } from "@/app/lib/global/locales";

/** The store the page shows and the page's language: every change of a coupon names them. */
export type CouponTarget = { storeId: number; locale: Locale };

/** A change that answers with the coupon as the server now has it. */
export function couponAnswer(answer: BffAnswer): ActionResult<Coupon, VendorWriteProblem> {
  if (answer.kind !== "ok") return { ok: false, code: vendorWriteProblem(answer) };
  const parsed = apiVendorCouponAnswerSchema.safeParse(answer.body);
  // The API said yes, but what it saved can't be read here.
  if (!parsed.success) return { ok: false, code: "NO_ANSWER" };
  return { ok: true, data: toCoupon(parsed.data.data) };
}
