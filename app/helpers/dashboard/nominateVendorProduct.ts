import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type NominateVendorProductCode = "ILLEGAL_TRANSITION" | "FAILED";

export type NominateVendorProductResult = ActionResult<{ id: string }, NominateVendorProductCode>;

/*
  Asks the CommerceHub team to show a product on the home page. The product
  then waits for an admin's answer (build notes 5 and 14).

  SWAP POINT: replace the body with POST /vendor/products/{id}/featured-nomination; its 409
  means the product is off sale or already nominated.
  Review states: "?mock=nominate-changed" and "?mock=nominate-failed".
*/
export async function nominateVendorProduct(
  product: { id: string },
  scenario: string,
): Promise<NominateVendorProductResult> {
  try {
    await mockLatency();
    if (scenario === "nominate-failed") return { ok: false, code: "FAILED" };
    if (scenario === "nominate-changed") return { ok: false, code: "ILLEGAL_TRANSITION" };
    return { ok: true, data: { id: product.id } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
