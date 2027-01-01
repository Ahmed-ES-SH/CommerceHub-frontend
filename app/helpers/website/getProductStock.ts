import * as z from "zod/mini";
import type { VariantAvailability } from "@/app/lib/global/catalogTypes";

const AVAILABILITY_PATH = "/bff/variants/availability";
const MAX_IDS_PER_REQUEST = 50;

const availabilityAnswerSchema = z.object({
  data: z.array(z.object({
    variant_id: z.string(),
    available: z.number(),
    purchasable: z.boolean(),
  })),
});

export type ProductStockRow = VariantAvailability;

/** GET /bff/variants/availability?ids=; throws when the stock could not be read. */
export async function getProductStock(variantIds: string[]): Promise<ProductStockRow[]> {
  const uniqueIds = [...new Set(variantIds)];
  const rows: ProductStockRow[] = [];
  for (let start = 0; start < uniqueIds.length; start += MAX_IDS_PER_REQUEST) {
    const ids = uniqueIds.slice(start, start + MAX_IDS_PER_REQUEST).join(",");
    const query = new URLSearchParams({ ids });
    const response = await fetch(`${AVAILABILITY_PATH}?${query.toString()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`Availability answered ${response.status}`);
    const payload: unknown = await response.json();
    const parsed = availabilityAnswerSchema.safeParse(payload);
    if (!parsed.success) throw new Error("Availability answer could not be read");
    rows.push(...parsed.data.data);
  }
  return rows;
}
