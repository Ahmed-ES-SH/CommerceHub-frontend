import { orderCounts } from "@/app/helpers/dashboard/getVendorOrders";
import { activeVariants } from "@/app/helpers/dashboard/vendorIndex";
import { copperKettleClock } from "@/app/lib/dashboard/mockData/copperKettleLedger";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import { copperKettleProducts } from "@/app/lib/dashboard/mockData/copperKettleProducts";
import { vendorState } from "@/app/lib/dashboard/mockData/vendorStates";
import { LOW_STOCK_MAX } from "@/app/lib/dashboard/vendorConstants";
import type { VendorLowStock, VendorProduct } from "@/app/lib/dashboard/vendorTypes";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";
import type { OrderStatus } from "@/app/lib/global/orderTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";

const STATS_DAYS = 30;
const BEST_SELLERS_MAX = 10;
const LOADING_REVIEW_MS = 1500;

export type VendorBestSeller = {
  product_id: string;
  name: string;
  image: ImageResource | null;
  icon: ProductIconName;
  sold: number;
};

export type VendorStats = {
  /** The confirmed orders of the last 30 days; a refunded order is cancelled, so it is out. */
  revenue_cents: number;
  /** Every order of the store, the same counts as the orders page. */
  orders_by_status: Record<OrderStatus, number>;
  /** Units sold in the last 30 days, the most first. */
  best_sellers: VendorBestSeller[];
  /** The products with little or nothing left, the ones that run out first. */
  low_stock: VendorLowStock[];
};

/** The confirmed orders of the last 30 days. */
function recentSales(orders: MockOrderRecord[], now: string): MockOrderRecord[] {
  const from = new Date(new Date(now).getTime() - STATS_DAYS * 24 * 60 * 60 * 1000);
  return orders.filter(
    (order) => order.status === "confirmed" && new Date(order.placed_at) >= from,
  );
}

function bestSellers(sales: MockOrderRecord[], products: VendorProduct[]): VendorBestSeller[] {
  const sold = new Map<string, number>();
  for (const item of sales.flatMap((order) => order.items)) {
    sold.set(item.product_id, (sold.get(item.product_id) ?? 0) + item.qty);
  }
  return products
    .map((product) => ({
      product_id: product.id,
      name: product.name,
      image: product.images[0] ?? null,
      icon: product.icon,
      sold: sold.get(product.id) ?? 0,
    }))
    .filter((entry) => entry.sold > 0)
    .sort((first, second) => second.sold - first.sold)
    .slice(0, BEST_SELLERS_MAX);
}

/** One row per product on sale: its option with the fewest units left. */
function lowStock(products: VendorProduct[]): VendorLowStock[] {
  return products
    .filter((product) => product.status === "active")
    .flatMap((product) => {
      // An archived version is off the shelf, so it is not the one that runs out.
      const variants = activeVariants(product);
      if (variants.length === 0) return [];
      const variant = variants.sort((first, second) => first.available - second.available)[0];
      return [
        {
          product_id: product.id,
          name: product.name,
          image: product.images[0] ?? null,
          icon: product.icon,
          variant_title: variants.length > 1 ? variant.title : null,
          available: variant.available,
          sold_out: variant.available === 0,
        },
      ];
    })
    .filter((entry) => entry.available <= LOW_STOCK_MAX)
    .sort((first, second) => first.available - second.available);
}

/*
  GET /vendor/stats?from=&to=: "Your store in numbers" (build notes 4). A
  failed load throws.

  SWAP POINT: replace the sample records with the API response. Review states:
  "stats-failed", "stats-loading", "no-sales" (a later clock, see
  copperKettleClock) and "stocked" (nothing runs low).
*/
export async function getVendorStats(scenario: string): Promise<VendorStats> {
  if (scenario === "stats-failed") throw new Error("The sample vendor stats failed to load");
  if (scenario === "stats-loading") {
    await new Promise((resolve) => setTimeout(resolve, LOADING_REVIEW_MS));
  }

  const state = vendorState(scenario);
  const orders = state.has_orders ? copperKettleOrders : [];
  const products = state.has_products ? copperKettleProducts() : [];
  const sales = recentSales(orders, copperKettleClock(scenario));

  return {
    revenue_cents: sales.reduce((sum, order) => sum + order.totals.grand_total_cents, 0),
    orders_by_status: orderCounts(orders),
    best_sellers: bestSellers(sales, products),
    low_stock: scenario === "stocked" ? [] : lowStock(products),
  };
}
