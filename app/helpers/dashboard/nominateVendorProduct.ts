import {
  VENDOR_WRITE_TIMEOUT_MS,
  vendorWriteProblem,
  type VendorProductTarget,
  type VendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type NominateVendorProductResult = ActionResult<
  null,
  /** The product or its store changed, so it can't be requested as it now is. */
  VendorWriteProblem | "ILLEGAL_TRANSITION" | "DEMO_RESTRICTED"
>;

/*
  Asks the CommerceHub team to show a product on the home page
  (POST /vendor/products/{id}/featured-nomination). It then waits for an
  admin's answer (build notes 5 and 14).
*/
export async function nominateVendorProduct({
  productId,
  storeId,
  locale,
}: VendorProductTarget): Promise<NominateVendorProductResult> {
  const answer = await sendToBff({
    method: "POST",
    path: `/bff/vendor/products/${productId}/featured-nomination`,
    body: { store_id: storeId },
    locale,
    timeoutMs: VENDOR_WRITE_TIMEOUT_MS,
  });
  if (answer.kind === "ok") return { ok: true, data: null };
  if (answer.kind === "refused") {
    const { code } = answer;
    if (code === "ILLEGAL_TRANSITION" || code === "DEMO_RESTRICTED") return { ok: false, code };
  }
  return { ok: false, code: vendorWriteProblem(answer) };
}
