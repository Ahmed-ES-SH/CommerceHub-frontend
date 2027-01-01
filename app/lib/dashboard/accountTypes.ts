import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";
import type { SessionStore } from "@/app/lib/global/me";
import type { StoreFaceId } from "@/app/lib/global/storeFaces";

/** One recent order in "Your orders": its number and its product picture or icon. */
export type AccountRecentOrder = {
  id: string;
  number: string;
  /** Null when the first product has no photo; the tile draws its icon instead. */
  image: { url: string; alt: string } | null;
  icon: ProductIconName;
};

export type AccountOrdersSummary = {
  orderCount: number;
  storeCount: number;
  /** The latest orders, at most six (build notes 17). */
  recent: AccountRecentOrder[];
};

/** One shop in "Stores on your street". */
export type AccountStreetStore = Omit<StoreCard, "product_count">;

/** What the store panel needs to paint a shopfront. */
export type AccountStoreFront = {
  slug: string;
  color: string;
  face: StoreFaceId;
  photoUrl: string;
};

/** What the server hands the Account settings page (research R5, R6). */
export type AccountPageData = {
  /** Null when the orders didn't load: that is not the same as having none. */
  orders: AccountOrdersSummary | null;
  streetStores: AccountStreetStore[];
  /** In street order. A store opened a moment ago is not among them yet. */
  storeFronts: AccountStoreFront[];
  /** The store of the review states that need one (`?mock=with-store`). */
  sampleStore: SessionStore;
};

/** The words a save can fail with (contracts/ui-data.md). */
export type AccountFailureCode = "WRONG_PASSWORD" | "DEMO_RESTRICTED" | "DEMO_READ_ONLY" | "FAILED";

/** Too many tries: the API says how long to wait, which can be up to an hour. */
export type AccountTooManyTries = { ok: false; code: "TOO_MANY"; seconds: number };
