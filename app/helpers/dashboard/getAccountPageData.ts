import { getMyOrders, type MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type {
  AccountPageData,
  AccountPageResult,
  AccountRecentOrder,
} from "@/app/lib/dashboard/accountTypes";
import { meForDemoRole } from "@/app/lib/global/mockSession";
import { mockStores } from "@/app/lib/global/mockData/stores";

/** The latest orders shown in "Your orders" (build notes 17). */
const RECENT_COUNT = 3;

/** The sample store a review state gives the person (copper-kettle is active). */
const SAMPLE_STORE_SLUG = "copper-kettle";

function recentOf(order: MyOrder): AccountRecentOrder | null {
  const first = order.items[0];
  if (!first) return null;
  return {
    id: order.id,
    number: order.number,
    status: order.status,
    fulfillment_status: order.fulfillment_status,
    image: first.image
      ? { url: first.image.url, alt: first.image.alt_text || first.product_name }
      : null,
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
  const recent = newestFirst
    .slice(0, RECENT_COUNT)
    .map(recentOf)
    .filter((order): order is AccountRecentOrder => order !== null);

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
    orders: { ...counts, recent },
    emailConfirmed: scenario !== "email-unconfirmed",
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
