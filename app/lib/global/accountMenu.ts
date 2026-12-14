import type { Me, SessionStore } from "@/app/lib/global/mockSession";

/*
  The pages the account menu can open (build notes 16). A page that has not
  been built yet stays out of the menu; turn its line on when its page lands.
*/
export const accountPages = {
  myOrders: true,
  accountSettings: true,
  // The seller dashboard lands with this phase, so its row is on.
  sellerDashboard: true,
  adminDashboard: true,
  openStore: true,
} as const;

/** The account trigger's look: a white pill in the cobalt bar, 44px to touch. */
export const accountTriggerClass =
  "group/trigger h-11 items-center gap-1.5 rounded-full bg-canvas-white px-4 text-[0.92rem] font-bold text-awning-cobalt-deep transition-colors duration-150 hover:bg-awning-mist max-sm:w-11 max-sm:justify-center max-sm:px-0";

/** The rows of the menu, in the order the build notes give them. */
export type AccountMenuItem =
  | "myOrders"
  | "accountSettings"
  | "sellerDashboard"
  | "openStore"
  | "adminDashboard"
  | "signOut";

/*
  The rows a signed-in person may open. A shopper without a store may open
  one; a seller has the seller dashboard instead; an admin has both.
*/
export function accountMenuItems(me: Me): AccountMenuItem[] {
  const items: AccountMenuItem[] = [];
  if (accountPages.myOrders) items.push("myOrders");
  if (accountPages.accountSettings) items.push("accountSettings");
  if (me.store) {
    if (accountPages.sellerDashboard) items.push("sellerDashboard");
  } else if (accountPages.openStore) {
    items.push("openStore");
  }
  if (me.is_platform_admin && accountPages.adminDashboard) items.push("adminDashboard");
  items.push("signOut");
  return items;
}

/** The second line under the seller dashboard row. */
export type AccountStoreLine =
  | { kind: "name"; name: string }
  | { kind: "status"; status: "waiting" | "rejected" | "suspended" };

/**
 * The line under the seller dashboard row: the store's name, or why the
 * store is not open. The item stays, because the dashboard explains what to
 * do about it.
 */
export function accountStoreLine(store: SessionStore): AccountStoreLine {
  if (store.status === "active") return { kind: "name", name: store.name };
  if (store.status === "pending") return { kind: "status", status: "waiting" };
  if (store.status === "rejected") return { kind: "status", status: "rejected" };
  return { kind: "status", status: "suspended" };
}
