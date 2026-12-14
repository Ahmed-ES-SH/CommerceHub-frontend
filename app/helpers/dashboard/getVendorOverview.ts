import {
  activeVariants,
  nextToPrepare,
  ordersToPrepare,
  toOrderSummary,
  toProductSummary,
  vendorBalance,
  vendorStoreCard,
} from "@/app/helpers/dashboard/vendorIndex";
import { LOW_STOCK_MAX } from "@/app/lib/dashboard/vendorConstants";
import { copperKettleClock, copperKettleLedger } from "@/app/lib/dashboard/mockData/copperKettleLedger";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type {
  VendorBalance,
  VendorLowStock,
  VendorOrderSummary,
  VendorProduct,
} from "@/app/lib/dashboard/vendorTypes";
import { storePages } from "@/app/lib/global/mockData/storePages";
import { orderStatuses, type OrderStatus, type StoreStatus } from "@/app/lib/global/orderTypes";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/*
  The seller's Overview (build notes 4): the balance, the recent orders, the
  numbers of the store and the products that need attention.
*/

const REVENUE_DAYS = 30;
const RECENT_ORDERS = 5;
const BEST_SELLERS = 3;
const LOW_STOCK_LIST = 4;

export type VendorOverview = {
  store: {
    slug: string;
    name: string;
    initials: string;
    logo: StoreCard["logo"];
    status: StoreStatus;
  };
  /** The day the dashboard shows, as the clock of the sample state. */
  today: string;
  balance: VendorBalance;
  /** The oldest order that is confirmed, paid and not packed yet. */
  next_to_prepare: VendorOrderSummary | null;
  /** How many orders wait to be packed. */
  orders_to_prepare: number;
  recent_orders: VendorOrderSummary[];
  /** The order totals of the last 30 days, without the refunded orders. */
  revenue_cents: number;
  orders_by_status: { status: OrderStatus; count: number }[];
  best_sellers: { product_id: string; name: string; sold: number }[];
  low_stock: VendorLowStock[];
  low_stock_count: number;
  sold_out_count: number;
  setup: { has_logo: boolean; has_products: boolean; has_landing_page: boolean };
};

/** The store of the seller, with the status of the sample state. */
function storeBlock(status: StoreStatus): VendorOverview["store"] {
  const card = vendorStoreCard();
  return {
    slug: card.slug,
    name: card.name,
    initials: card.initials,
    logo: card.logo,
    status,
  };
}

/** The steps of "Get your store ready" that the store has done already. */
function setupBlock(scenario: string, products: VendorProduct[]): VendorOverview["setup"] {
  const card = vendorStoreCard();
  const isNew = scenario === "new";
  return {
    // The seller uploads a logo while creating the store (build notes 08), so
    // a brand new store already has one (build notes 04: the step is done).
    has_logo: isNew || card.logo !== null,
    has_products: products.length > 0,
    has_landing_page: (storePages[card.slug]?.published_at ?? null) !== null && !isNew,
  };
}

/** The order totals of the last 30 days, without the refunded orders. */
function revenueCents(orders: MockOrderRecord[], now: string): number {
  const from = new Date(new Date(now).getTime() - REVENUE_DAYS * 24 * 60 * 60 * 1000);
  return orders
    .filter((order) => order.status === "confirmed")
    .filter((order) => new Date(order.placed_at) >= from)
    .reduce((sum, order) => sum + order.totals.grand_total_cents, 0);
}

/** The products with the most units sold, over the orders that were paid. */
function bestSellers(
  orders: MockOrderRecord[],
  products: VendorProduct[],
): { product_id: string; name: string; sold: number }[] {
  const sold = new Map<string, number>();
  for (const order of orders) {
    if (!order.paid_at) continue;
    // A cancelled or a refunded order did not sell, so it counts for nothing.
    if (order.status === "cancelled" || order.payment_status === "refunded") continue;
    for (const item of order.items) {
      sold.set(item.product_id, (sold.get(item.product_id) ?? 0) + item.qty);
    }
  }
  return products
    .map((product) => ({
      product_id: product.id,
      name: product.name,
      sold: sold.get(product.id) ?? 0,
    }))
    .filter((entry) => entry.sold > 0)
    .sort((first, second) => second.sold - first.sold)
    .slice(0, BEST_SELLERS);
}

/** The products with little stock, the ones that run out first (build notes 4). */
function lowStock(products: VendorProduct[]): VendorLowStock[] {
  return products
    .filter((product) => product.status === "active")
    .flatMap((product) => {
      // An archived version is off the shelf, so it is not the one that runs out.
      const variants = activeVariants(product);
      if (variants.length === 0) return [];
      const variant = variants.sort(
        (first, second) => first.available - second.available,
      )[0];
      return [
        {
          product_id: product.id,
          name: product.name,
          variant_title: variants.length > 1 ? variant.title : null,
          available: variant.available,
          sold_out: variant.available === 0,
        },
      ];
    })
    .filter((entry) => entry.available <= LOW_STOCK_MAX)
    .sort((first, second) => first.available - second.available)
    .slice(0, LOW_STOCK_LIST);
}

/** How many orders each status holds, for the numbers above the list. */
function statusCounts(orders: MockOrderRecord[]): { status: OrderStatus; count: number }[] {
  return orderStatuses.map((status) => ({
    status,
    count: orders.filter((order) => order.status === status).length,
  }));
}

export type VendorOverviewResult =
  { ok: true; overview: VendorOverview } | { ok: false };

/*
  GET /vendor/overview: the store's numbers, its balance and its recent orders.

  SWAP POINT: replace the sample records with the API response, and report a
  failed call as { ok: false }; the page then shows its load-error panel.
  The names "failed" and "loading" of the state switch open those two states.
*/
export async function getVendorOverview(scenario: string): Promise<VendorOverviewResult> {
  if (scenario === "failed") return { ok: false };
  // The loading state keeps the page on its skeleton long enough to review it.
  if (scenario === "loading") {
    await new Promise((resolve) => setTimeout(resolve, 1500));
  }
  return { ok: true, overview: buildOverview(scenario) };
}

function buildOverview(scenario: string): VendorOverview {
  const state = vendorState(scenario);
  const now = copperKettleClock(scenario);
  // A store that cannot sell has no orders, and a brand new or a rejected
  // one has no products either (vendorStates.ts).
  const orders = state.has_orders ? copperKettleOrders : [];
  const products = state.has_products ? copperKettleProducts() : [];
  const summaries = products.map(toProductSummary);

  return {
    store: storeBlock(state.status),
    today: now,
    balance: vendorBalance(copperKettleLedger(scenario)),
    next_to_prepare: nextToPrepare(orders),
    orders_to_prepare: ordersToPrepare(orders).length,
    recent_orders: orders.slice(0, RECENT_ORDERS).map(toOrderSummary),
    revenue_cents: revenueCents(orders, now),
    orders_by_status: statusCounts(orders),
    best_sellers: bestSellers(orders, products),
    low_stock: lowStock(products),
    low_stock_count: summaries.filter((product) => product.low_stock).length,
    sold_out_count: summaries.filter((product) => product.sold_out).length,
    setup: setupBlock(scenario, products),
  };
}
