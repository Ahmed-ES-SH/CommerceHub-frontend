import "server-only";
import { couponExampleQuery } from "@/app/helpers/dashboard/couponExampleQuery";
import { NEW_COUPON_RULES } from "@/app/helpers/dashboard/couponFormValues";
import { getSellerStore } from "@/app/helpers/dashboard/getSellerStore";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { toCouponExample, toSavedCoupon } from "@/app/helpers/dashboard/vendorCouponMappers";
import { recordId } from "@/app/helpers/global/recordId";
import type { CouponExample, CouponFormData, CouponRules } from "@/app/lib/dashboard/couponTypes";
import {
  apiCouponExampleAnswerSchema,
  apiSavedCouponAnswerSchema,
} from "@/app/lib/dashboard/vendorCouponSchemas";
import type { Locale } from "@/app/lib/global/locales";

export type CouponFormResult =
  | { ok: true; data: CouponFormData }
  | { ok: false; code: "NOT_FOUND" | "FAILED" };

/** Null when it can't be read: the form opens, says so and asks again from the browser. */
async function readExample(
  rules: CouponRules,
  couponId: string | null,
): Promise<CouponExample | null> {
  const query = couponExampleQuery(rules, couponId);
  const answer = await readPrivateApi(
    `/api/vendor/coupons/example?${query}`,
    apiCouponExampleAnswerSchema,
  );
  if (answer.kind === "ok") return toCouponExample(answer.data.data);
  console.error("[coupons] the example cart could not be read");
  return null;
}

/*
  What the coupon form starts from (build notes 20): the saved coupon, or
  nothing for a new one, and its example cart (contracts/vendor.md, Coupons).
  The reads need the seller, so the page calls requireStoreOwner() before this.
*/
export async function getCouponForm(
  couponId: string | null,
  locale: Locale,
): Promise<CouponFormResult> {
  // An id that can name no coupon is answered without asking the API.
  if (couponId !== null && recordId(couponId) === null) return { ok: false, code: "NOT_FOUND" };

  const [store, saved] = await Promise.all([
    getSellerStore(locale),
    couponId === null
      ? null
      : readPrivateApi(`/api/vendor/coupons/${couponId}`, apiSavedCouponAnswerSchema),
  ]);
  if (saved?.kind === "refused" && saved.status === 404) return { ok: false, code: "NOT_FOUND" };
  if (store.kind !== "ok" || (saved && saved.kind !== "ok")) {
    console.error("[coupons] the coupon form could not be read");
    return { ok: false, code: "FAILED" };
  }

  const { coupon, last_used_at } = saved
    ? toSavedCoupon(saved.data.data)
    : { coupon: null, last_used_at: null };
  return {
    ok: true,
    data: {
      coupon,
      last_used_at,
      now: new Date().toISOString(),
      store_id: store.store.id,
      store_status: store.store.status,
      store_slug: store.store.slug,
      example: await readExample(coupon ?? NEW_COUPON_RULES, coupon?.id ?? null),
    },
  };
}
