import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import type { Me, SessionStore } from "@/app/lib/global/mockSession";
import type { ProductIconName } from "@/app/lib/global/productIcons";

/** One photo of the "Your orders" panel: a product from a recent order. */
export type AccountPhoto = {
  id: string;
  /** Null when the product has no photo; the panel draws its icon instead. */
  url: string | null;
  alt: string;
  icon: ProductIconName;
};

export type AccountOrdersSummary = {
  orderCount: number;
  storeCount: number;
  /** The latest orders' first products, at most six (build notes 17). */
  photos: AccountPhoto[];
};

/** What the server hands the Account settings page (research R5, R6). */
export type AccountPageData = {
  orders: AccountOrdersSummary;
  /** False while the address the person changed has not been confirmed. */
  emailConfirmed: boolean;
  /** Each store's colors and lettering, by slug, for "its own front". */
  fronts: Record<string, StoreTheme>;
  /** Three painted fronts for the "Open your own store" panel. */
  openingSoonFronts: StoreTheme[];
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
