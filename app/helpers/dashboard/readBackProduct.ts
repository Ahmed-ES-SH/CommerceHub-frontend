import { findSavedProduct, readSavedProduct } from "@/app/helpers/dashboard/productFormReads";
import { isActive } from "@/app/helpers/dashboard/productOptionRows";
import type { ProductFormValues } from "@/app/lib/dashboard/productFormSchema";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";

/*
  What the server holds after a save: of the product with this id, or of one
  that may have been created although no answer said so.
*/

type ReadBack =
  /** It couldn't be read, so what was saved isn't known. */
  | { kind: "unread" }
  /** No such product was created. */
  | { kind: "absent" }
  /** It was deleted meanwhile. */
  | { kind: "gone" }
  | { kind: "found"; productId: string; product: VendorProduct };

export async function readBackProduct(
  productId: string | null,
  values: ProductFormValues,
): Promise<ReadBack> {
  try {
    let id = productId;
    if (!id) {
      const sku = values.versions.find(isActive)?.sku.trim() ?? "";
      const found = await findSavedProduct(values.slug.trim(), sku);
      if (!found.ok) return { kind: "unread" };
      if (!found.productId) return { kind: "absent" };
      id = found.productId;
    }
    const read = await readSavedProduct(id);
    if (!read.ok) return { kind: "unread" };
    return read.product
      ? { kind: "found", productId: id, product: read.product }
      : { kind: "gone" };
  } catch {
    // The request for the read didn't get through.
    return { kind: "unread" };
  }
}
