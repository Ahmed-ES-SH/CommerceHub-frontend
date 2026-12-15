import { adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { adminPayoutRecords, adminStoreBalances, adminStoreSales } from "@/app/helpers/dashboard/adminFinance";
import { getAdminAlerts } from "@/app/helpers/dashboard/getAdminAlerts";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { mockProducts } from "@/app/lib/global/mockData";
import type { AdminOverviewAlerts, AdminSales, AdminTopStore } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress, AdminAlert } from "@/app/lib/dashboard/adminTypes";

const TOP_STORES = 5;

function urgentAlert(alert: AdminAlert): AdminOverviewAlerts["most_urgent"] {
  const store = adminStoreRecords.find((candidate) => candidate.id === alert.store.id);
  if (!store) throw new Error(`Unknown sample alert store: ${alert.store.id}`);
  const { slug, name, initials, theme } = store;
  return {
    order_number: alert.order_number,
    amount_cents: alert.amount_cents,
    customer_name: alert.customer.name,
    store: { slug, name, initials, theme },
  };
}

export async function getAdminOverviewAlerts(address: AdminAddress): Promise<AdminOverviewAlerts> {
  // SWAP POINT: GET /admin/alerts?state=open; the store's initials and theme are not in the planned answer yet.
  const { counts, typeCounts, mostUrgent } = await getAdminAlerts(address);
  return {
    open_count: counts.open,
    type_counts: typeCounts,
    most_urgent: mostUrgent && urgentAlert(mostUrgent),
  };
}

export async function getAdminSales(address: AdminAddress): Promise<AdminSales> {
  // SWAP POINT: GET /admin/stats; the paid out total and the store balances are not in the planned answer yet.
  const scenario = await adminReadScenario(address, "sales-failed");
  const totals: AdminSales = {
    sales_volume_cents: 0,
    commission_cents: 0,
    paid_out_cents: 0,
    payout_count: adminPayoutRecords(scenario).length,
    store_balance_cents: 0,
  };
  for (const { store, balance } of adminStoreBalances(scenario)) {
    const sales = adminStoreSales(store.slug);
    totals.sales_volume_cents += sales.sales_volume_cents;
    totals.commission_cents += sales.commission_cents;
    totals.paid_out_cents += balance.paid_out_cents;
    totals.store_balance_cents += balance.available_cents + balance.pending_cents;
  }
  return totals;
}

/** The first photo of the store's newest featured product, or of its newest product. A newer sample product has a higher id. */
function storePhoto(slug: string): AdminTopStore["photo"] {
  const newestFirst = mockProducts
    .filter((product) => product.store_slug === slug)
    .sort((first, second) => Number(second.id) - Number(first.id));
  const product = newestFirst.find((candidate) => candidate.featured !== undefined) ?? newestFirst[0];
  return product?.images[0] ?? null;
}

/** The stores with the highest sales volume, the best first. A store without sales is never one of them. */
export async function getAdminTopStores(address: AdminAddress): Promise<AdminTopStore[]> {
  // SWAP POINT: GET /admin/stats; the commission and the photo of a store are not in the planned answer yet.
  const scenario = await adminReadScenario(address, "top-stores-failed");
  return adminStoreBalances(scenario)
    .map(({ store: { id, slug, name, initials, status, theme } }) => ({
      id,
      slug,
      name,
      initials,
      status,
      theme,
      photo: storePhoto(slug),
      ...adminStoreSales(slug),
    }))
    .filter((store) => store.sales_volume_cents > 0)
    .sort((first, second) => second.sales_volume_cents - first.sales_volume_cents)
    .slice(0, TOP_STORES);
}
