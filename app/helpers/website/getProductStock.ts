import { getAvailability } from "@/app/helpers/website/getAvailability";
import { MAX_LINE_QTY } from "@/app/lib/global/cartStore";
import type { VariantAvailability } from "@/app/lib/global/catalogTypes";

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

/** SWAP POINT: GET /variants/availability?ids=; scenarios shape the local demo response. */
export async function getProductStock(
  variantIds: string[],
  scenario: string,
  retryCount = 0,
): Promise<ProductStockRow[]> {
  const rows = await getAvailability(variantIds);
  if (!isProductStockScenario(scenario)) return rows;
  if (scenario === "checking") await new Promise((resolve) => setTimeout(resolve, 900));
  if (scenario === "stock-failed" && retryCount === 0) throw new Error("Stock check failed");
  if (scenario === "sold-out") return rows.map((row) => ({ ...row, available: 0, purchasable: false }));
  if (scenario === "low-stock") return overrideFirstStock(rows, 4);
  if (scenario === "option-sold-out") return overrideFirstStock(rows, 0);
  if (scenario === "quantity-limit") return overrideFirstStock(rows, MAX_LINE_QTY);
  return rows;
}
