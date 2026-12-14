import { getMyOrders, type MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type {
  AccountPageData,
  AccountPageResult,
  AccountPhoto,
} from "@/app/lib/dashboard/accountTypes";
import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import { meForDemoRole } from "@/app/lib/global/mockSession";
import { mockStores } from "@/app/lib/global/mockData/stores";

/** Build notes 17: the photos come from the latest orders, up to six. */
const MAX_PHOTOS = 6;

/** Three of the sample stores stand in for the "Opening soon" fronts. */
const OPENING_SOON_COUNT = 3;

/** The sample store a review state gives the person (copper-kettle is active). */
const SAMPLE_STORE_SLUG = "copper-kettle";

function photoOf(order: MyOrder): AccountPhoto | null {
  const first = order.items[0];
  if (!first) return null;
  return {
    id: first.id,
    url: first.image?.url ?? null,
    alt: first.image?.alt_text || first.product_name,
    icon: first.icon,
  };
}

/*
  The review state "no-orders" is My orders' "empty"; "one-order" keeps only
  the newest order. Every other state reads the shopper's six sample orders.
*/
function ordersScenario(scenario: string): string {
  return scenario === "no-orders" ? "empty" : scenario;
}

function sampleFronts(): Record<string, StoreTheme> {
  return Object.fromEntries(mockStores.map((store) => [store.slug, store.theme]));
}

/*
  GET /me, plus the shopper's order summary from GET /shopper/orders: what
  the Account settings page shows around the forms (build notes 17).

  SWAP POINT: replace the sample records with the API responses. A failed
  call is { ok: false }; the page then shows its load-error panel, never an
  empty account. The review states are opened with `?mock=` (loading,
  failed, no-orders, one-order, email-unconfirmed).
*/
export async function getAccountPageData(scenario: string): Promise<AccountPageResult> {
  const answer = await getMyOrders({ scenario: ordersScenario(scenario) });
  if (!answer.ok) return { ok: false };

  const newestFirst = scenario === "one-order" ? answer.list.data.slice(0, 1) : answer.list.data;
  const photos = newestFirst
    .slice(0, MAX_PHOTOS)
    .map(photoOf)
    .filter((photo): photo is AccountPhoto => photo !== null);

  const counts =
    scenario === "one-order"
      ? {
          orderCount: newestFirst.length,
          storeCount: new Set(newestFirst.map((order) => order.store.slug)).size,
        }
      : { orderCount: answer.list.orderCount, storeCount: answer.list.storeCount };

  const sampleStore = mockStores.find((store) => store.slug === SAMPLE_STORE_SLUG);
  if (!sampleStore) return { ok: false };

  const data: AccountPageData = {
    orders: { ...counts, photos },
    emailConfirmed: scenario !== "email-unconfirmed",
    fronts: sampleFronts(),
    openingSoonFronts: mockStores.slice(0, OPENING_SOON_COUNT).map((store) => store.theme),
    sampleMe: { ...meForDemoRole("customer"), is_demo: false },
    sampleStore: {
      id: sampleStore.id,
      slug: sampleStore.slug,
      name: sampleStore.name,
      status: "active",
    },
  };
  return { ok: true, data };
}
