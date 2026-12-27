import { couponAnswer, type CouponTarget } from "@/app/helpers/dashboard/couponRequests";
import {
  VENDOR_WRITE_TIMEOUT_MS,
  type VendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import { sendToBff, type BffRequest } from "@/app/helpers/global/sendToBff";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import { apiCouponLimitDetailsSchema } from "@/app/lib/dashboard/vendorCouponSchemas";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type SaveCouponInput = CouponTarget & {
  /** The saved coupon's id, or null to add a new one. */
  couponId: string | null;
  /** The API's own field names (couponRequestBody). */
  body: NonNullable<BffRequest["body"]>;
};

export type SaveCouponResult =
  | ActionResult<Coupon, VendorWriteProblem | "CODE_TAKEN">
  /** An order used the coupon while the seller was typing. */
  | { ok: false; code: "LIMIT_TOO_LOW"; used_count: number }
  /** The API names the fields it can't take. */
  | { ok: false; code: "INVALID"; fields: string[] };

/* Adds a coupon (POST /vendor/coupons) or saves the changes to one (PATCH /vendor/coupons/{id}). */
export async function saveVendorCoupon({
  couponId,
  body,
  storeId,
  locale,
}: SaveCouponInput): Promise<SaveCouponResult> {
  const answer = await sendToBff({
    method: couponId === null ? "POST" : "PATCH",
    path: couponId === null ? "/bff/vendor/coupons" : `/bff/vendor/coupons/${couponId}`,
    body: { ...body, store_id: storeId },
    locale,
    timeoutMs: VENDOR_WRITE_TIMEOUT_MS,
  });

  if (answer.kind === "refused") {
    if (answer.code === "COUPON_CODE_TAKEN") return { ok: false, code: "CODE_TAKEN" };
    if (answer.code === "VALIDATION_FAILED") {
      return { ok: false, code: "INVALID", fields: answer.fields };
    }
    if (answer.code === "COUPON_LIMIT_TOO_LOW") {
      const details = apiCouponLimitDetailsSchema.safeParse(answer.details);
      if (details.success) return { ok: false, code: "LIMIT_TOO_LOW", ...details.data };
    }
  }
  return couponAnswer(answer);
}
