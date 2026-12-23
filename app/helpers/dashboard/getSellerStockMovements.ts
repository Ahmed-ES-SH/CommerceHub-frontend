import "server-only";
import { readPrivatePage } from "@/app/helpers/dashboard/readPrivateApi";
import { toStockMovement } from "@/app/helpers/dashboard/vendorProductMappers";
import { recordId } from "@/app/helpers/global/recordId";
import { LIST_PER_PAGE } from "@/app/lib/dashboard/vendorConstants";
import { apiStockMovementListSchema } from "@/app/lib/dashboard/vendorProductSchemas";
import type { VendorStockMovement } from "@/app/lib/dashboard/vendorTypes";
import type { Paginated } from "@/app/lib/global/catalogTypes";

export type SellerStockMovementsResult =
  /** `movements` is null for an id that can name no product. */
  { ok: true; movements: Paginated<VendorStockMovement> | null } | { ok: false };

/**
 * GET /vendor/inventory/movements: how the stock on hand of one product's
 * options changed, newest first. Holds and their releases are left out.
 * Another store's product has no movements.
 */
export async function getSellerStockMovements(
  productId: string,
  page = 1,
): Promise<SellerStockMovementsResult> {
  const id = recordId(productId);
  if (id === null) return { ok: true, movements: null };

  const query = new URLSearchParams({
    product_id: String(id),
    on_hand_changed: "1",
    page: String(page),
    per_page: String(LIST_PER_PAGE),
  });
  const list = await readPrivatePage("/api/vendor/inventory/movements", query, apiStockMovementListSchema);
  if (!list) return { ok: false };
  return { ok: true, movements: { data: list.data.map(toStockMovement), meta: list.meta } };
}
