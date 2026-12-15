import { copperKettleCoupons, olderCoupons } from "@/app/lib/dashboard/mockData/copperKettleCoupons";
import { COPPER_KETTLE_SLUG, copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { Coupon } from "@/app/lib/dashboard/couponTypes";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";
import { computeOrderMoney, orderItem } from "@/app/lib/global/mockData/orders/define";

/*
  The sample coupons, orders and products of each "?mock=" state, shared by
  the coupons list and the coupon form so the two pages agree. The names are
  explained in getVendorCoupons.ts and getCouponForm.ts. This file goes when
  those helpers call the API.
*/

type CouponOrder = Pick<MockOrderRecord, "number" | "placed_at" | "items" | "totals">;

const HIGH_MINIMUM_CENTS = 500000;
const RAISED_MINIMUM_CENTS = 40000;

/** A $302.00 cart: $5.00 off brings the shipping back, so the customer pays more (build notes 20). */
function biggerBillOrder(): CouponOrder {
  const items = [
    orderItem("oi-090-1", COPPER_KETTLE_SLUG, "dinner-plates-set-of-4", 0, 3),
    orderItem("oi-090-2", COPPER_KETTLE_SLUG, "speckled-stoneware-mug", 0, 2),
    orderItem("oi-090-3", COPPER_KETTLE_SLUG, "ramen-bowl", 0, 1),
  ];
  const subtotal = items.reduce((sum, item) => sum + item.line_total_cents, 0);
  return {
    number: "CH-000090",
    placed_at: "2026-12-05T09:20:00Z",
    items,
    totals: computeOrderMoney(subtotal, 500).totals,
  };
}

/** A store without orders cannot have a used coupon. */
export function isUnused(scenario: string): boolean {
  return scenario.startsWith("unused") || !vendorState(scenario).has_orders;
}

export function couponsOfScenario(scenario: string): Coupon[] {
  // A new or a rejected store has not added anything yet (vendorStates.ts).
  if (scenario === "empty" || !vendorState(scenario).has_products) return [];
  if (scenario === "many") return [...copperKettleCoupons, ...olderCoupons];
  if (scenario === "raised-minimum") {
    return copperKettleCoupons.map((coupon) =>
      coupon.code === "KILN10" ? { ...coupon, min_subtotal_cents: RAISED_MINIMUM_CENTS } : coupon,
    );
  }
  if (!isUnused(scenario)) return copperKettleCoupons;
  return copperKettleCoupons.map((coupon) => ({
    ...coupon,
    used_count: 0,
    is_active: coupon.is_active && scenario !== "unused-none-active",
    min_subtotal_cents:
      scenario === "unused-high-minimum" ? HIGH_MINIMUM_CENTS : coupon.min_subtotal_cents,
  }));
}

export function productsOfScenario(scenario: string): VendorProduct[] {
  const hasProducts = scenario !== "unused-no-products" && vendorState(scenario).has_products;
  return hasProducts ? copperKettleProducts() : [];
}

/** The newest order with a coupon, or with this one; an expired order gave its use back. */
export function newestCouponOrder(code?: string): MockOrderRecord | null {
  return copperKettleOrders
    .filter((order) => order.coupon_code && order.status !== "expired")
    .filter((order) => code === undefined || order.coupon_code === code)
    .reduce<MockOrderRecord | null>(
      (newest, order) => (newest && newest.placed_at >= order.placed_at ? newest : order),
      null,
    );
}

export function lastOrderOf(coupon: Coupon, scenario: string): CouponOrder | null {
  if (isUnused(scenario)) return null;
  if (scenario === "bigger-bill" && coupon.code === "SECONDS5") return biggerBillOrder();
  return newestCouponOrder(coupon.code);
}
