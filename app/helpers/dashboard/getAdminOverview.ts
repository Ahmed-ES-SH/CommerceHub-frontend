import { adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { adminPayoutRecords, adminStoreBalances, adminStoreSales } from "@/app/helpers/dashboard/adminFinance";
import { adminStorePicture } from "@/app/helpers/dashboard/adminStorePicture";
import { getAdminAlerts } from "@/app/helpers/dashboard/getAdminAlerts";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import type {
  AdminOverviewAlert,
  AdminOverviewAlerts,
  AdminSales,
  AdminTopStore,
} from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress, AdminAlert } from "@/app/lib/dashboard/adminTypes";

const TOP_STORES = 5;

function overviewAlert(alert: AdminAlert): AdminOverviewAlert {
  const store = adminStoreRecords.find((candidate) => candidate.id === alert.store.id);
  if (!store) throw new Error(`Unknown sample alert store: ${alert.store.id}`);
  const { customer, store: alertStore, ...rest } = alert;
  return {
    ...rest,
    customer_name: customer.name,
    store: { ...alertStore, ...adminStorePicture(store) },
  };
}

export async function getAdminOverviewAlerts(address: AdminAddress): Promise<AdminOverviewAlerts> {
  // SWAP POINT: GET /admin/alerts?state=open; the store's picture is not in the planned answer yet.
  const { counts, data, mostUrgent } = await getAdminAlerts({ ...address, state: "open", page: undefined });
  const chosen: AdminAlert[] = [];
  const add = (alert: AdminAlert | null | undefined) => {
    if (alert && !chosen.some((picked) => picked.id === alert.id)) chosen.push(alert);
  };
  add(mostUrgent);
  for (const alert of data) {
    if (chosen.length >= 3) break;
    add(alert);
  }
  return { open_count: counts.open, alerts: chosen.map(overviewAlert) };
}

export async function getAdminSales(address: AdminAddress): Promise<AdminSales> {
  // SWAP POINT: GET /admin/stats; the paid out total and the store balances are not in the planned answer yet.
  const scenario = await adminReadScenario(address, "sales-failed");
  const hasData = scenario !== "empty";
  const totals: AdminSales = {
    sales_volume_cents: 0,
    commission_cents: 0,
    paid_out_cents: 0,
    payout_count: adminPayoutRecords(scenario).length,
    store_balance_cents: 0,
    orders_total: hasData ? mockOrders.length : 0,
    active_stores: hasData ? adminStoreRecords.filter((store) => store.status === "active").length : 0,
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

/** The stores with the highest sales volume, the best first. A store without sales is never one of them. */
export async function getAdminTopStores(address: AdminAddress): Promise<AdminTopStore[]> {
  // SWAP POINT: GET /admin/stats; the commission of a store is not in the planned answer yet.
  const scenario = await adminReadScenario(address, "top-stores-failed");
  return adminStoreBalances(scenario)
    .map(({ store }) => ({
      id: store.id,
      slug: store.slug,
      name: store.name,
      initials: store.initials,
      status: store.status,
      ...adminStorePicture(store),
      ...adminStoreSales(store.slug),
    }))
    .filter((store) => store.sales_volume_cents > 0)
    .sort((first, second) => second.sales_volume_cents - first.sales_volume_cents)
    .slice(0, TOP_STORES);
}
