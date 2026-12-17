import { adminPageNumber, adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { firstValue } from "@/app/helpers/global/firstValue";
import { pageOf } from "@/app/helpers/global/pageOf";
import { adminPayoutRecords, adminStoreBalances } from "@/app/helpers/dashboard/adminFinance";
import { adminStorePicture } from "@/app/helpers/dashboard/adminStorePicture";
import { payoutBooks } from "@/app/helpers/dashboard/adminPayoutBooks";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { ADMIN_PAGE_SIZES } from "@/app/lib/dashboard/adminConstants";
import type { AdminPayoutBalance, AdminPayoutRow, AdminPayoutStore } from "@/app/lib/dashboard/adminPayoutTypes";
import type { AdminAddress, AdminPayout, AdminScenario, AdminStoreRecord } from "@/app/lib/dashboard/adminTypes";

const storeById = new Map(adminStoreRecords.map((store) => [store.id, store]));

function payoutStore(record: AdminStoreRecord): AdminPayoutStore {
  const { id, slug, name } = record;
  return { id, slug, name, ...adminStorePicture(record) };
}

function payoutBalances(scenario: AdminScenario, payouts: AdminPayout[]): AdminPayoutBalance[] {
  return adminStoreBalances(scenario).map(({ store, balance }) => ({
    store: { ...payoutStore(store), status: store.status },
    owner_name:
      scenario === "demo" && shouldHideAccount(store.owner.email) ? hiddenPerson.name : store.owner.name,
    available_cents: balance.available_cents,
    pending_cents: balance.pending_cents,
    paid_out_cents: balance.paid_out_cents,
    last_payout_at: payouts.find((payout) => payout.store.id === store.id)?.created_at ?? null,
  }));
}

/** The demo admin sees no admin's name; an account that is gone stays "A former admin". */
function payoutRow(payout: AdminPayout, scenario: AdminScenario): AdminPayoutRow {
  const store = storeById.get(payout.store.id);
  if (!store) throw new Error(`Unknown admin payout store: ${payout.store.id}`);
  return {
    ...payout,
    store: payoutStore(store),
    recorded_by: scenario === "demo" && payout.recorded_by ? hiddenPerson.name : payout.recorded_by,
  };
}

/** The money page: the balances and totals of every store, and one page of payouts, newest first. */
export async function getAdminPayouts(address: AdminAddress) {
  // SWAP POINT: GET /admin/payouts?store&page and GET /admin/stores/balances; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(address);
  const filterStore = adminStoreRecords.find((store) => store.slug === firstValue(address.store));
  const allPayouts = adminPayoutRecords(scenario);
  const payouts = allPayouts
    .filter((payout) => !filterStore || payout.store.id === filterStore.id)
    .map((payout) => payoutRow(payout, scenario));
  return {
    ...pageOf(payouts, adminPageNumber(address.page), ADMIN_PAGE_SIZES.payouts),
    ...payoutBooks(payoutBalances(scenario, allPayouts)),
    /** The store of the address; null when it names none, or one that doesn't exist. */
    filter_store: filterStore ? payoutStore(filterStore) : null,
  };
}

export type AdminPayoutsAnswer = Awaited<ReturnType<typeof getAdminPayouts>>;
