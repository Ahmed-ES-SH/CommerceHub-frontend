import "server-only";
import { getSellerStore } from "@/app/helpers/dashboard/getSellerStore";
import { readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { toVendorCouponList } from "@/app/helpers/dashboard/vendorCouponMappers";
import type { CouponSort } from "@/app/helpers/dashboard/vendorCouponsView";
import { mapTheme } from "@/app/helpers/website/catalogMappers";
import type { CouponStatus, VendorCouponList } from "@/app/lib/dashboard/couponTypes";
import { apiVendorCouponListSchema } from "@/app/lib/dashboard/vendorCouponSchemas";
import { LIST_PER_PAGE } from "@/app/lib/dashboard/vendorConstants";
import type { Locale } from "@/app/lib/global/locales";

/*
  The seller's coupons (contracts/vendor.md, Coupon list): one page of the
  list, the number of coupons per status, the last order with a coupon and the
  checkout preview. A list that can't be read answers { ok: false }, so it is
  never shown as "no coupons". The reads need the seller, so the page calls
  requireStoreOwner() before this.
*/

/** The longest search the API takes. */
const SEARCH_MAX_LENGTH = 100;

export type VendorCouponsQuery = {
  status?: CouponStatus;
  q?: string;
  sort?: CouponSort;
  page?: number;
};

export type VendorCouponsResult = { ok: true; list: VendorCouponList } | { ok: false };

function listQuery({ status, q, sort, page = 1 }: VendorCouponsQuery): URLSearchParams {
  const query = new URLSearchParams({ page: String(page), per_page: String(LIST_PER_PAGE) });
  if (status) query.set("status", status);
  if (sort) query.set("sort", sort);
  // Cut by characters, as the API counts them, so no character is split in two.
  const search = Array.from(q?.trim() ?? "").slice(0, SEARCH_MAX_LENGTH).join("");
  if (search) query.set("q", search);
  return query;
}

/** GET /vendor/coupons. A page past the end shows the last one. */
export async function getVendorCoupons(
  query: VendorCouponsQuery,
  locale: Locale,
): Promise<VendorCouponsResult> {
  const [list, answer] = await Promise.all([
    readPrivatePage("/api/vendor/coupons", listQuery(query), apiVendorCouponListSchema),
    // The checkout preview is drawn in the store's colors.
    getSellerStore(locale),
  ]);
  if (!list || answer.kind !== "ok") {
    console.error("[coupons] the list could not be read");
    return { ok: false };
  }

  const { slug, name, theme } = answer.store;
  return { ok: true, list: toVendorCouponList(list, { slug, name, theme: mapTheme(theme) }) };
}
