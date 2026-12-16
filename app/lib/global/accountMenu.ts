import type { Me, SessionStore } from "@/app/lib/global/mockSession";

/** The account trigger's look: a Night Ink line pill in the white bar, 44px to touch. */
export const accountTriggerClass =
  "group/trigger h-11 items-center gap-1.5 rounded-full border-2 border-night-ink px-4 text-[0.92rem] font-bold text-night-ink transition-colors duration-150 hover:bg-night-ink hover:text-canvas-white max-sm:w-11 max-sm:justify-center max-sm:px-0";

/** Added to accountTriggerClass where the trigger is the person icon alone: a 44px circle. */
export const accountIconTriggerClass = "w-11 justify-center px-0";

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
  const items: AccountMenuItem[] = ["myOrders", "accountSettings"];
  items.push(me.store ? "sellerDashboard" : "openStore");
  if (me.is_platform_admin) items.push("adminDashboard");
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
