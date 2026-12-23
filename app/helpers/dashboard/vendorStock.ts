import { LOW_STOCK_MAX } from "@/app/lib/dashboard/vendorConstants";
import type { ApiStockRow } from "@/app/lib/dashboard/vendorProductSchemas";
import type { VendorProductStatus, VendorStockOption } from "@/app/lib/dashboard/vendorTypes";

/*
  A product's options as the pages read their units. No sample data lives
  here, so the browser may import it.
*/

/** One of Laravel's stock rows as a page reads it: a product without options goes by its name. */
export function toStockOption(row: ApiStockRow, productName: string): VendorStockOption {
  return {
    id: String(row.variant_id),
    title: row.variant_label || productName,
    sku: row.sku,
    on_hand: row.on_hand,
    reserved: row.reserved,
    available: row.available,
  };
}

/** The nearly gone options a row of the list names; only a product on sale warns. */
export function lowStockOptions(
  status: VendorProductStatus,
  options: VendorStockOption[],
): VendorStockOption[] {
  if (status !== "active") return [];
  return options.filter((option) => option.available > 0 && option.available <= LOW_STOCK_MAX);
}
