import { exampleCouponPreview } from "@/app/helpers/dashboard/couponPreview";
import {
  couponsOfScenario,
  isUnused,
  newestCouponOrder,
  productsOfScenario,
} from "@/app/helpers/dashboard/couponSamples";
import { couponStatus } from "@/app/helpers/dashboard/couponStatus";
import {
  sortedCoupons,
  type CouponSort,
} from "@/app/helpers/dashboard/vendorCouponsView";
import { vendorPage, vendorStoreCard } from "@/app/helpers/dashboard/vendorIndex";
import { scenarioFails } from "@/app/helpers/dashboard/vendorScenarioGate";
import type {
  Coupon,
  CouponLastUse,
  CouponPreview,
  CouponStatus,
  VendorCouponList,
} from "@/app/lib/dashboard/couponTypes";
import { copperKettleClock } from "@/app/lib/dashboard/mockData/copperKettleLedger";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";

/*
  The seller's coupons (build notes 20): one page of the list, the number of
  coupons per status, the last order with a coupon and the checkout preview.

  SWAP POINT: GET /vendor/coupons?status=&q=&sort=&page=. The plan has the
  list only; the numbers, the last order and the preview still need an answer
  from the API.

  Review states: "?mock=failed", "?mock=loading", "?mock=empty" (no coupons),
  "?mock=many" (14 coupons, two pages), "?mock=unused" (nobody used one yet),
  "?mock=unused-none-active" (and no code to share), "?mock=unused-no-products"
  and "?mock=unused-high-minimum" (no example cart), and the store's own
  "?mock=pending", "new", "rejected" and "suspended". The answers to a change
  are in setVendorCouponActive.ts and deleteVendorCoupon.ts.
*/

export type VendorCouponsQuery = {
  status?: CouponStatus;
  q?: string;
  sort?: CouponSort;
  page?: number;
};

export type VendorCouponsResult = { ok: true; list: VendorCouponList } | { ok: false };

function countByStatus(coupons: Coupon[], now: string): Record<CouponStatus, number> {
  const counts = { active: 0, scheduled: 0, limit_reached: 0, expired: 0, off: 0 };
  for (const coupon of coupons) counts[couponStatus(coupon, now)] += 1;
  return counts;
}

function toLastUse(order: MockOrderRecord, coupon: Coupon): CouponLastUse {
  return {
    coupon,
    order_number: order.number,
    placed_at: order.placed_at,
    customer_name: order.customer.name,
    discount_cents: order.totals.discount_cents,
    items: order.items.map(({ id, product_name, image, icon }) => ({ id, product_name, image, icon })),
  };
}

/** The last order and the preview, which shows that order or else an example cart. */
function couponUse(
  coupons: Coupon[],
  newestActive: Coupon | null,
  scenario: string,
): { last_use: CouponLastUse | null; preview: CouponPreview | null } {
  const order = isUnused(scenario) ? null : newestCouponOrder();
  const used = coupons.find((coupon) => coupon.code === order?.coupon_code);
  if (order && used) {
    return {
      last_use: toLastUse(order, used),
      preview: { coupon: used, kind: "order", totals: order.totals },
    };
  }
  const shown = newestActive ?? coupons[0];
  if (!shown) return { last_use: null, preview: null };
  return { last_use: null, preview: exampleCouponPreview(shown, productsOfScenario(scenario)) };
}

export async function getVendorCoupons(
  query: VendorCouponsQuery,
  scenario: string,
): Promise<VendorCouponsResult> {
  if (await scenarioFails(scenario)) return { ok: false };
  try {
    const now = copperKettleClock(scenario);
    const coupons = couponsOfScenario(scenario);
    const newestActive = coupons.find((coupon) => couponStatus(coupon, now) === "active") ?? null;
    const word = query.q?.trim().toLowerCase();
    const filtered = coupons.filter(
      (coupon) =>
        (!query.status || couponStatus(coupon, now) === query.status) &&
        (!word || coupon.code.toLowerCase().includes(word)),
    );
    const ordered = sortedCoupons(filtered, query.sort ?? null);
    const { slug, name, theme } = vendorStoreCard();
    return {
      ok: true,
      list: {
        ...vendorPage(ordered, query.page ?? 1),
        now,
        store: { slug, name, theme },
        counts: countByStatus(coupons, now),
        total_all: coupons.length,
        newest_active: newestActive,
        ...couponUse(coupons, newestActive, scenario),
      },
    };
  } catch (error) {
    console.error(error);
    return { ok: false };
  }
}
