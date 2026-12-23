import {
  VENDOR_WRITE_TIMEOUT_MS,
  vendorWriteProblem,
  type VendorProductTarget,
  type VendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type DeleteVendorProductResult = ActionResult<
  null,
  VendorWriteProblem | "PRODUCT_IN_ORDERS"
>;

/*
  Deletes a product with its photos, options and stock. The server knows
  whether past orders hold it: it then answers PRODUCT_IN_ORDERS and the
  page offers to archive instead (build notes 5). The page never guesses.
*/
export async function deleteVendorProduct({
  productId,
  storeId,
  locale,
}: VendorProductTarget): Promise<DeleteVendorProductResult> {
  const answer = await sendToBff({
    method: "DELETE",
    path: `/bff/vendor/products/${productId}`,
    body: { store_id: storeId },
    locale,
    timeoutMs: VENDOR_WRITE_TIMEOUT_MS,
  });
  if (answer.kind === "ok") return { ok: true, data: null };
  if (answer.kind === "refused" && answer.code === "PRODUCT_IN_ORDERS") {
    return { ok: false, code: "PRODUCT_IN_ORDERS" };
  }
  return { ok: false, code: vendorWriteProblem(answer) };
}
