import { adminPageNumber, adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { pageOf } from "@/app/helpers/global/pageOf";
import { adminPayoutRecords, adminStoreBalances } from "@/app/helpers/dashboard/adminFinance";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminAddress, AdminPayout, AdminScenario, AdminStoreMoney } from "@/app/lib/dashboard/adminTypes";

export type AdminPayoutFilters = AdminAddress & { store?: string; page?: string | string[] };

function payoutBalanceRows(scenario: AdminScenario, payouts: AdminPayout[]): AdminStoreMoney[] {
  return adminStoreBalances(scenario).map(({ store, balance }) => ({
    store: { id: store.id, slug: store.slug, name: store.name, status: store.status },
    balance,
    payouts: payouts.filter((payout) => payout.store.slug === store.slug),
  }));
}

function payoutTotals(balances: AdminStoreMoney[]) {
  return {
    ready_to_pay_out_cents: balances.reduce((sum, row) => sum + Math.max(0, row.balance.available_cents), 0),
    pending_cents: balances.reduce((sum, row) => sum + row.balance.pending_cents, 0),
    paid_out_cents: balances.reduce((sum, row) => sum + row.balance.paid_out_cents, 0),
  };
}

export async function getAdminPayouts(filters: AdminPayoutFilters) {
  // SWAP POINT: GET /admin/payouts?store&page and GET /admin/stores/balances; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(filters);
  const knownStore = adminStoreRecords.find((store) => store.slug === filters.store);
  const allPayouts = adminPayoutRecords(scenario);
  const payouts = allPayouts.filter((payout) => !knownStore || payout.store.slug === knownStore.slug);
  const balances = payoutBalanceRows(scenario, allPayouts);
  return {
    ...pageOf(payouts, adminPageNumber(filters.page), ADMIN_PAGE_SIZES.payouts),
    balances,
    totals: payoutTotals(balances),
  };
}
