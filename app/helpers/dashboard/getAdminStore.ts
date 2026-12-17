import { adminReadScenario } from "@/app/helpers/dashboard/adminIndex";
import { adminStoreBalances } from "@/app/helpers/dashboard/adminFinance";
import { adminStorePicture } from "@/app/helpers/dashboard/adminStorePicture";
import { hiddenPerson, shouldHideAccount } from "@/app/helpers/dashboard/hidePeople";
import { EMPTY_ADMIN_STORE_BALANCE } from "@/app/lib/dashboard/adminConstants";
import { adminStoreRecords } from "@/app/lib/dashboard/mockData/adminStores";
import { adminStoreSubscriberCounts } from "@/app/lib/dashboard/mockData/adminStoreSubscribers";
import { mockProducts } from "@/app/lib/global/mockData";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import type {
  AdminAddress,
  AdminScenario,
  AdminStoreDetails,
  AdminStoreRecord,
} from "@/app/lib/dashboard/adminTypes";

const WINDOW_PHOTOS = 3;

/** The demo admin sees no real person: not the owner, and no name in the history either. */
function demoSafeStore(store: AdminStoreDetails): AdminStoreDetails {
  const hideOwner = shouldHideAccount(store.owner.email);
  return {
    ...store,
    owner: hideOwner ? { ...store.owner, ...hiddenPerson } : store.owner,
    status_history: store.status_history.map((entry) => {
      const isShownOwner = !hideOwner && entry.actor === store.owner.name;
      return entry.actor === null || isShownOwner ? entry : { ...entry, actor: hiddenPerson.name };
    }),
  };
}

function storeBalance(slug: string, scenario: AdminScenario): AdminStoreDetails["balance"] {
  const row = adminStoreBalances(scenario).find((entry) => entry.store.slug === slug);
  const { available_cents, pending_cents, paid_out_cents } = row?.balance ?? EMPTY_ADMIN_STORE_BALANCE;
  return { available_cents, pending_cents, paid_out_cents };
}

function windowPhotos(slug: string): AdminStoreDetails["window_photos"] {
  return mockProducts
    .filter((product) => product.store_slug === slug)
    .flatMap((product) => product.images.slice(0, 1))
    .slice(0, WINDOW_PHOTOS);
}

function storeDetails(record: AdminStoreRecord, scenario: AdminScenario): AdminStoreDetails {
  const history = [...record.status_history].sort((first, second) => second.at.localeCompare(first.at));
  return {
    id: record.id,
    slug: record.slug,
    name: record.name,
    initials: record.initials,
    status: record.status,
    description: record.description,
    ...adminStorePicture(record),
    product_count: record.product_count,
    owner: record.owner,
    ever_approved: record.ever_approved,
    status_history: history,
    balance: storeBalance(record.slug, scenario),
    order_count: mockOrders.filter((order) => order.store.slug === record.slug).length,
    subscriber_count: adminStoreSubscriberCounts[record.slug] ?? 0,
    window_photos: windowPhotos(record.slug),
    updated_at: history[0]?.at ?? record.last_submitted_at,
  };
}

/** One store by its id or web address; null when there is no such store. */
export async function getAdminStore(
  storeId: string,
  address: AdminAddress = {},
): Promise<AdminStoreDetails | null> {
  // SWAP POINT: GET /admin/stores/{storeId}; the paid out total and the window photos are not in the planned answer yet.
  // Mock states are ADMIN_MOCK_SCENARIO_NAMES in adminConstants.ts.
  const scenario = await adminReadScenario(address);
  if (scenario === "empty") return null;
  const record = adminStoreRecords.find((store) => store.id === storeId || store.slug === storeId);
  if (!record) return null;
  const store = storeDetails(record, scenario);
  return scenario === "demo" ? demoSafeStore(store) : store;
}
