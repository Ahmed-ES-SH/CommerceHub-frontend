"use server";

import { getCurrentUser } from "@/app/helpers/global/currentUser";
import { mockLatency } from "@/app/helpers/global/mockLatency";
import { copperKettleOrders } from "@/app/lib/dashboard/mockData/copperKettleOrders";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type DeleteVendorProductCode = "PRODUCT_IN_ORDERS" | "FAILED";

export type DeleteVendorProductResult = ActionResult<{ id: string }, DeleteVendorProductCode>;

/*
  Deletes a product with its photos, options and stock. The server knows
  whether past orders hold it: it then answers PRODUCT_IN_ORDERS and the
  page offers to archive instead (build notes 5). The page never guesses.

  A server action only so the sample orders, which hold shoppers' names,
  stay on the server instead of travelling to the browser.

  SWAP POINT: replace the body with DELETE /vendor/products/{id}; the API's
  409 for a product in orders becomes PRODUCT_IN_ORDERS, and the orders
  lookup and "use server" go. The sample asks its orders for the product.
  Review state: "?mock=delete-failed".
*/
export async function deleteVendorProduct(
  product: { id: string },
  scenario: string,
): Promise<DeleteVendorProductResult> {
  try {
    // Anyone can call a server action, whatever page is on their screen.
    const me = await getCurrentUser();
    if (!me?.store) return { ok: false, code: "FAILED" };
    await mockLatency();
    if (scenario === "delete-failed") return { ok: false, code: "FAILED" };
    const inOrders = copperKettleOrders.some((order) =>
      order.items.some((item) => item.product_id === product.id),
    );
    if (inOrders) return { ok: false, code: "PRODUCT_IN_ORDERS" };
    return { ok: true, data: { id: product.id } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
