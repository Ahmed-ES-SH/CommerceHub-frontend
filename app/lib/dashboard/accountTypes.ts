import type { ProductIconName } from "@/app/lib/global/productIcons";
import type { FulfillmentStatus, OrderStatus } from "@/app/lib/global/orderTypes";
import type { Me, SessionStore } from "@/app/lib/global/mockSession";

/** One recent order in "Your orders": its product picture or icon and its statuses. */
export type AccountRecentOrder = {
  id: string;
  number: string;
  status: OrderStatus;
  fulfillment_status: FulfillmentStatus;
  /** Null when the first product has no photo; the row draws its icon instead. */
  image: { url: string; alt: string } | null;
  icon: ProductIconName;
};

export type AccountOrdersSummary = {
  orderCount: number;
  storeCount: number;
  /** The latest orders, at most three (build notes 17). */
  recent: AccountRecentOrder[];
};

/** What the server hands the Account settings page (research R5, R6). */
export type AccountPageData = {
  orders: AccountOrdersSummary;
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
