import { toRowImage } from "@/app/helpers/dashboard/vendorProductMappers";
import { NEUTRAL_PRODUCT_ICON } from "@/app/helpers/website/catalogFallback";
import type { ApiVendorStats } from "@/app/lib/dashboard/vendorOverviewSchemas";
import type { VendorStatsData } from "@/app/lib/dashboard/vendorOverviewTypes";

/* How the seller's numbers map onto vendorOverviewTypes.ts. */

type ProductRecord = Pick<ApiVendorStats["best_sellers"][number], "product_id" | "name" | "image">;

/** What a row of either list shows of its product. */
function toProductRow({ product_id, name, image }: ProductRecord) {
  return {
    product_id: String(product_id),
    name,
    image: image && toRowImage(image, name),
    // The row names no product address, so there is no icon of its own to draw.
    icon: NEUTRAL_PRODUCT_ICON,
  };
}

export function toVendorStats({ revenue_cents, best_sellers, low_stock }: ApiVendorStats): VendorStatsData {
  return {
    revenue_cents,
    best_sellers: best_sellers.map((record) => ({ ...toProductRow(record), sold: record.units_sold })),
    low_stock: low_stock.map((record) => ({
      ...toProductRow(record),
      variant_title: record.variant_label,
      available: record.available,
      sold_out: record.available === 0,
    })),
  };
}
