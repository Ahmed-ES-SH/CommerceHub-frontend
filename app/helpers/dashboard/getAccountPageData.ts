import { loadMyOrders } from "@/app/helpers/dashboard/loadMyOrders";
import type {
  AccountOrdersSummary,
  AccountPageData,
  AccountRecentOrder,
  AccountStoreFront,
} from "@/app/lib/dashboard/accountTypes";
import type { MyOrder } from "@/app/lib/dashboard/orderListTypes";
import { mockStores, type MockStore } from "@/app/lib/global/mockData/stores";

/** The latest orders shown in "Your orders" (build notes 17). */
const RECENT_COUNT = 6;

/** The sample store a review state gives the person (copper-kettle is active). */
const SAMPLE_STORE_SLUG = "copper-kettle";
/** Real ids start at 1, so no real store can be mistaken for the sample one. */
const SAMPLE_STORE_ID = 0;

/** The shops in "Stores on your street", in the order they are shown. */
const STREET_STORE_SLUGS = ["copper-kettle", "northwind-knits", "paper-and-pine"];

function recentOf(order: MyOrder): AccountRecentOrder | null {
  const first = order.items[0];
  if (!first) return null;
  return {
    id: order.id,
    number: order.number,
    image: first.image
      ? { url: first.image.url, alt: first.image.alt_text || first.product_name }
      : null,
    icon: first.icon,
  };
}

function storeFrontOf(store: MockStore): AccountStoreFront {
  return {
    slug: store.slug,
    color: store.theme.primary_color,
    face: store.theme.face,
    photoUrl: store.hero_image.url,
  };
}

async function loadOrdersSummary(): Promise<AccountOrdersSummary | null> {
  const answer = await loadMyOrders();
  if (!answer.ok) return null;

  const { data, orderCount, storeCount } = answer.list;
  const recent = data
    .slice(0, RECENT_COUNT)
    .map(recentOf)
    .filter((order): order is AccountRecentOrder => order !== null);
  return { orderCount, storeCount, recent };
}

/*
  What the Account settings page shows around the forms (build notes 17): the
  shopper's order summary, and sample shopfronts. The shop fronts and the store
  of the review states stay samples until the API has them.
*/
export async function getAccountPageData(): Promise<AccountPageData> {
  const sampleStore = mockStores.find((store) => store.slug === SAMPLE_STORE_SLUG) ?? mockStores[0];
  return {
    orders: await loadOrdersSummary(),
    streetStores: STREET_STORE_SLUGS.flatMap(
      (slug) => mockStores.find((store) => store.slug === slug) ?? [],
    ),
    storeFronts: mockStores.map(storeFrontOf),
    sampleStore: {
      id: SAMPLE_STORE_ID,
      slug: sampleStore.slug,
      name: sampleStore.name,
      status: "active",
      can_sell: true,
      rejection_reason: null,
    },
  };
}
