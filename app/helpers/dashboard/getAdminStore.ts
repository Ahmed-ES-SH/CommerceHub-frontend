import { adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { adminStoreBalances } from "@/app/helpers/dashboard/adminFinance";
import { EMPTY_ADMIN_STORE_BALANCE } from "@/app/lib/dashboard/adminConstants";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";
import type { AdminAddress, AdminStore } from "@/app/lib/dashboard/adminTypes";

function demoSafeOwner(store: AdminStore): AdminStore {
  if (!shouldHideAccount(store.owner.email)) return store;
  return { ...store, owner: { ...store.owner, ...hiddenPerson } };
}

export async function getAdminStore(storeId: string, address: AdminAddress = {}): Promise<AdminStore | null> {
  // SWAP POINT: GET /admin/stores/{storeId}; mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(address);
  if (scenario === "empty") return null;
  const record = adminStoreRecords.find((store) => store.id === storeId || store.slug === storeId);
  if (!record) return null;
  const balance = adminStoreBalances(scenario).find((entry) => entry.store.slug === record.slug)?.balance
    ?? EMPTY_ADMIN_STORE_BALANCE;
  const store: AdminStore = { ...record, balance };
  return scenario === "demo" ? demoSafeOwner(store) : store;
}
