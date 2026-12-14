import { mockLatency } from "@/app/helpers/global/mockLatency";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type ArchiveVendorProductCode = "FAILED";

export type ArchiveVendorProductResult = ActionResult<{ id: string }, ArchiveVendorProductCode>;

/*
  Takes a product off the shelf: shoppers no longer see it and it leaves
  their carts, while past orders keep it (build notes 5).

  SWAP POINT: replace the body with PATCH /vendor/products/{id} sending
  { status: "archived" }. Review state: "?mock=archive-failed".
*/
export async function archiveVendorProduct(
  product: { id: string },
  scenario: string,
): Promise<ArchiveVendorProductResult> {
  try {
    await mockLatency();
    if (scenario === "archive-failed") return { ok: false, code: "FAILED" };
    return { ok: true, data: { id: product.id } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
