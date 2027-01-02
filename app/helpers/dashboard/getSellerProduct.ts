import "server-only";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import { toVendorProduct } from "@/app/helpers/dashboard/vendorProductMappers";
import { recordId } from "@/app/helpers/global/recordId";
import { getCategories } from "@/app/helpers/website/getCategories";
import { apiVendorProductAnswerSchema } from "@/app/lib/dashboard/vendorProductSchemas";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";

export type VendorProductLoad = { ok: true; product: VendorProduct | null } | { ok: false };

/**
 * GET /vendor/products/{id}: the product, null when the store has no such one,
 * or { ok: false } when it or the category tree can't be read.
 */
export async function getSellerProduct(productId: string): Promise<VendorProductLoad> {
  const id = recordId(productId);
  if (id === null) return { ok: true, product: null };

  const [answer, categories] = await Promise.all([
    readPrivateApi(`/api/vendor/products/${id}`, apiVendorProductAnswerSchema),
    getCategories(),
  ]);
  if (answer.kind === "ok") {
    // Without the tree the product would look as if it had no category.
    return categories
      ? { ok: true, product: toVendorProduct(answer.data.data, categories) }
      : { ok: false };
  }
  return answer.kind === "refused" && answer.status === 404
    ? { ok: true, product: null }
    : { ok: false };
}
