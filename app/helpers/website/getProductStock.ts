import * as z from "zod/mini";
import type { VariantAvailability } from "@/app/lib/global/catalogTypes";
import { MAX_LINE_QUANTITY } from "@/app/lib/global/shopperCart/cartLines";

const AVAILABILITY_PATH = "/bff/variants/availability";
const MAX_IDS_PER_REQUEST = 50;

const availabilityAnswerSchema = z.object({
  data: z.array(z.object({
    variant_id: z.string(),
    available: z.number(),
    purchasable: z.boolean(),
  })),
});

export const productStockScenarios = [
  "checking",
  "low-stock",
  "option-sold-out",
  "sold-out",
  "stock-failed",
  "quantity-limit",
] as const;

function isProductStockScenario(scenario: string) {
  return (productStockScenarios as readonly string[]).includes(scenario);
}

export type ProductStockRow = VariantAvailability;

function overrideFirstStock(rows: ProductStockRow[], available: number) {
  return rows.map((row, index) => index === 0
    ? { ...row, available, purchasable: available > 0 }
    : row);
}

async function fetchAvailability(variantIds: string[]): Promise<ProductStockRow[]> {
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

/** GET /bff/variants/availability?ids=; scenarios shape the live answer for demo states. */
export async function getProductStock(
  variantIds: string[],
  scenario: string,
  retryCount = 0,
): Promise<ProductStockRow[]> {
  const rows = await fetchAvailability(variantIds);
  if (!isProductStockScenario(scenario)) return rows;
  if (scenario === "checking") await new Promise((resolve) => setTimeout(resolve, 900));
  if (scenario === "stock-failed" && retryCount === 0) throw new Error("Stock check failed");
  if (scenario === "sold-out") return rows.map((row) => ({ ...row, available: 0, purchasable: false }));
  if (scenario === "low-stock") return overrideFirstStock(rows, 4);
  if (scenario === "option-sold-out") return overrideFirstStock(rows, 0);
  if (scenario === "quantity-limit") return overrideFirstStock(rows, MAX_LINE_QUANTITY);
  return rows;
}
