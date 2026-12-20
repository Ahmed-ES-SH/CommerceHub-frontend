"use server";

import { storeHasOrders } from "@/app/helpers/dashboard/getVendorStoreSettings";
import { getCurrentUser } from "@/app/helpers/global/currentUser";
import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type DeleteVendorStoreCode = "STORE_HAS_ORDERS" | "DEMO_RESTRICTED" | "FAILED";

export type DeleteVendorStoreResult = ActionResult<{ slug: string }, DeleteVendorStoreCode>;

/*
  Deletes the seller's store with its shopfront, products, photos, coupons
  and subscribers. The server decides whether it may: a store that has orders
  and the shared demo store are refused, whatever the page believed when it
  was drawn (build notes 8). The address typed in the dialog is checked here
  too, so a request that skips the dialog is refused as well.

  A server action only so the sample orders stay on the server.

  SWAP POINT: DELETE /vendor/store; its 409 for a store with orders becomes
  STORE_HAS_ORDERS and its 403 for the demo account DEMO_RESTRICTED. The
  sample reads the review state: "?mock=demo", "?mock=delete-demo",
  "?mock=delete-has-orders" and "?mock=delete-failed".
*/
export async function deleteVendorStore(
  slug: string,
  typedSlug: string,
  scenario: string,
): Promise<DeleteVendorStoreResult> {
  try {
    // Anyone can call a server action, whatever page is on their screen.
    const me = await getCurrentUser();
    if (!me?.store) return { ok: false, code: "FAILED" };
    await mockLatency();
    if (scenario === "demo" || scenario === "delete-demo") return { ok: false, code: "DEMO_RESTRICTED" };
    if (scenario === "delete-has-orders" || storeHasOrders(scenario)) return { ok: false, code: "STORE_HAS_ORDERS" };
    if (scenario === "delete-failed" || typedSlug !== slug) return { ok: false, code: "FAILED" };
    return { ok: true, data: { slug } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
