import {
  VENDOR_WRITE_TIMEOUT_MS,
  vendorWriteProblem,
  type VendorProductTarget,
  type VendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type ArchiveVendorProductResult = ActionResult<
  null,
  /** Unarchiving only: no option is on sale, so there is nothing to sell. */
  VendorWriteProblem | "NO_ACTIVE_OPTION"
>;

async function changeStatus(
  status: "active" | "archived",
  { productId, storeId, locale }: VendorProductTarget,
): Promise<ArchiveVendorProductResult> {
  const answer = await sendToBff({
    method: "PATCH",
    path: `/bff/vendor/products/${productId}`,
    body: { status, store_id: storeId },
    locale,
    timeoutMs: VENDOR_WRITE_TIMEOUT_MS,
  });
  if (answer.kind === "ok") return { ok: true, data: null };
  if (answer.kind === "refused" && answer.fields.includes("status")) {
    return { ok: false, code: "NO_ACTIVE_OPTION" };
  }
  return { ok: false, code: vendorWriteProblem(answer) };
}

/** Takes a product off the shelf; its options and past orders stay (PATCH /vendor/products/{id}). */
export function archiveVendorProduct(target: VendorProductTarget) {
  return changeStatus("archived", target);
}

/** Puts an archived product on sale again. */
export function unarchiveVendorProduct(target: VendorProductTarget) {
  return changeStatus("active", target);
}
