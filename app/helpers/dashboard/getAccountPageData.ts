import { loadMyOrders } from "@/app/helpers/dashboard/loadMyOrders";
import { ownHeroPhoto } from "@/app/helpers/global/ownHeroPhoto";
import { getHomeData } from "@/app/helpers/website/getHomeData";
import { getStore } from "@/app/helpers/website/getStore";
import type {
  AccountOrdersSummary,
  AccountPageData,
  AccountRecentOrder,
  AccountStoreFront,
} from "@/app/lib/dashboard/accountTypes";
import type { MyOrder } from "@/app/lib/dashboard/orderListTypes";

/** The latest orders shown in "Your orders" (build notes 17). */
const RECENT_COUNT = 6;

/** The shops in "Stores on your street": the first ones of the home page's street. */
const STREET_STORE_COUNT = 3;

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

async function loadOwnFront(slug: string): Promise<AccountStoreFront | null> {
  // The page stands without the front, so a store page that can't be read only leaves it out.
  const storefront = await getStore(slug).catch(() => null);
  if (!storefront || "unavailable" in storefront) return null;

  const { store } = storefront;
  return {
    slug: store.slug,
    color: store.theme.primary_color,
    face: store.theme.face,
    photoUrl: ownHeroPhoto(store)?.url ?? null,
  };
}

/*
  What the Account settings page shows around the forms (build notes 17): the
  shopper's order summary, the street's shops and the seller's own front.
*/
export async function getAccountPageData(ownStoreSlug: string | null): Promise<AccountPageData> {
  const [orders, home, ownFront] = await Promise.all([
    loadOrdersSummary(),
    getHomeData(),
    ownStoreSlug === null ? null : loadOwnFront(ownStoreSlug),
  ]);
  return { orders, streetStores: home.stores.slice(0, STREET_STORE_COUNT), ownFront };
}
