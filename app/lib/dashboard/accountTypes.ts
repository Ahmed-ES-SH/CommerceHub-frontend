import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { ProductIconName } from "@/app/lib/global/productIcons";
import type { Me, SessionStore } from "@/app/lib/global/mockSession";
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
  orders: AccountOrdersSummary;
  streetStores: AccountStreetStore[];
  /** In street order. A store opened a moment ago is not among them yet. */
  storeFronts: AccountStoreFront[];
  /** False while the address the person changed has not been confirmed. */
  emailConfirmed: boolean;
  /** Who the page shows when a review state is opened without signing in. */
  sampleMe: Me;
  sampleStore: SessionStore;
};

export type AccountPageResult = { ok: true; data: AccountPageData } | { ok: false };

/** The words a save can fail with (contracts/ui-data.md). */
export type AccountFailureCode =
  | "WRONG_PASSWORD"
  | "TOO_MANY"
  | "DEMO_RESTRICTED"
  | "FAILED";
