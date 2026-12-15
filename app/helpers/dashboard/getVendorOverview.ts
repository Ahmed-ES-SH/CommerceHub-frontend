import {
  nextToPrepare,
  ordersToPrepare,
  toOrderSummary,
  vendorBalance,
  vendorStoreCard,
} from "@/app/helpers/dashboard/vendorIndex";
import { copperKettleClock, copperKettleLedger } from "@/app/lib/dashboard/mockData/copperKettleLedger";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import type { VendorBalance, VendorOrderSummary, VendorProduct } from "@/app/lib/dashboard/vendorTypes";
import { storePages } from "@/app/lib/global/mockData/storePages";
import type { StoreStatus } from "@/app/lib/global/orderTypes";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/*
  The seller's Overview (build notes 4): the balance, the recent orders and
  the steps of a new store. "Your store in numbers" is its own request
  (getVendorStats.ts), so it can fail on its own.
*/

const RECENT_ORDERS = 5;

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

export type VendorOverviewResult =
  { ok: true; overview: VendorOverview } | { ok: false };

/*
  GET /vendor/overview: the store's balance and its recent orders.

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

  return {
    store: storeBlock(state.status),
    today: now,
    balance: vendorBalance(copperKettleLedger(scenario)),
    next_to_prepare: nextToPrepare(orders),
    orders_to_prepare: ordersToPrepare(orders).length,
    recent_orders: orders.slice(0, RECENT_ORDERS).map(toOrderSummary),
    setup: setupBlock(scenario, products),
  };
}
