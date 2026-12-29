import "server-only";
import { getSellerStore } from "@/app/helpers/dashboard/getSellerStore";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { sellerStoreCard } from "@/app/helpers/dashboard/sellerStoreCard";
import { toVendorBalanceReport } from "@/app/helpers/dashboard/vendorBalanceMappers";
import { toVendorOrderList } from "@/app/helpers/dashboard/vendorOrderMappers";
import { apiVendorBalanceAnswerSchema } from "@/app/lib/dashboard/vendorBalanceSchemas";
import { apiVendorOrderListSchema } from "@/app/lib/dashboard/vendorOrderSchemas";
import { apiVendorPagePublishedSchema } from "@/app/lib/dashboard/vendorOverviewSchemas";
import type { VendorOverviewData, VendorOverviewLoad } from "@/app/lib/dashboard/vendorOverviewTypes";
import type { ApiVendorStore } from "@/app/lib/dashboard/vendorStoreSchemas";
import type { VendorBalance, VendorBalanceReport } from "@/app/lib/dashboard/vendorTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The seller's Overview but its numbers (loadVendorStats.ts), which fail on
  their own. The reads need the seller, so the page calls requireStoreOwner()
  before this.
*/

const RECENT_ORDERS = 5;

/** The next release is the first of the days: `next_available_at` can name a day that brings nothing. */
function toBalance({ available_cents, pending_cents, pending_days }: VendorBalanceReport): VendorBalance {
  const [next] = pending_days;
  return {
    available_cents,
    pending_cents,
    next_available_at: next?.date ?? null,
    next_available_cents: next?.amount_cents ?? 0,
  };
}

/** Only a pending or rejected store has setup steps, so only it has its landing page read. */
async function readSetup(
  store: ApiVendorStore,
): Promise<{ ok: true; setup: VendorOverviewData["setup"] } | { ok: false }> {
  if (store.status !== "pending" && store.status !== "rejected") return { ok: true, setup: null };

  const page = await readPrivateApi("/api/vendor/page", apiVendorPagePublishedSchema);
  if (page.kind !== "ok") return { ok: false };
  return {
    ok: true,
    setup: {
      has_logo: store.logo !== null,
      has_products: store.product_count > 0,
      has_landing_page: page.data.data.is_published_by_seller,
    },
  };
}

export async function loadVendorOverview(locale: Locale): Promise<VendorOverviewLoad> {
  const [orders, balance, seller] = await Promise.all([
    readPrivateApi(`/api/vendor/orders?per_page=${RECENT_ORDERS}`, apiVendorOrderListSchema),
    readPrivateApi("/api/vendor/balance", apiVendorBalanceAnswerSchema),
    getSellerStore(locale),
  ]);
  if (orders.kind !== "ok" || balance.kind !== "ok" || seller.kind !== "ok") return { ok: false };

  const readiness = await readSetup(seller.store);
  if (!readiness.ok) return { ok: false };

  const list = toVendorOrderList(orders.data);
  const { slug, name, initials, logo, status } = sellerStoreCard(seller.store);
  return {
    ok: true,
    overview: {
      store: { slug, name, initials, logo, status },
      today: new Date().toISOString(),
      balance: toBalance(toVendorBalanceReport(balance.data.data)),
      next_to_prepare: list.next_to_prepare,
      orders_to_prepare: list.confirmed_by_delivery.unfulfilled,
      orders_by_status: list.counts,
      recent_orders: list.data,
      setup: readiness.setup,
    },
  };
}
