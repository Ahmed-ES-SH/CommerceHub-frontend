import { mockLatency } from "@/app/helpers/global/mockLatency";
import { stockAfter } from "@/app/lib/dashboard/stockAdjustSchema";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";
import type { ActionResult } from "@/app/lib/global/actionResult";

export type StockAdjustment = {
  /** One signed change for each option: the API's StockAdjustment.delta. */
  changes: { variant_id: string; delta: number }[];
  note: string;
};

/**
  The failure that carries the units as they are now. A real 409 would hold
  them or the page would read them again; here the helper hands them over.
*/
export type StockChanged = { ok: false; code: "STOCK_CHANGED"; options: VendorStockOption[] };

export type AdjustVendorStockResult =
  | ActionResult<{ options: VendorStockOption[] }, "FAILED">
  | StockChanged;

/** The sample's change in the meantime: another order holds two units of each option. */
const SAMPLE_RESERVED = 2;

function meanwhile(seen: VendorStockOption[]): VendorStockOption[] {
  return seen.map((option) => {
    const reserved = Math.min(Math.max(option.reserved, SAMPLE_RESERVED), option.on_hand);
    return { ...option, reserved, available: option.on_hand - reserved };
  });
}

/*
  Adds or removes units of a product's options, with a note only the seller
  reads. A change that would leave fewer units than are reserved is refused
  by the server: the page checks it first, the server has the last word.

  SWAP POINT: replace the body with POST /vendor/products/{id}/stock-adjustments
  sending { changes, note }; the answer holds the options as they are now. A 409
  for numbers that moved becomes STOCK_CHANGED. `seen` (the units the seller
  looked at) is for the sample only: the API needs no such thing. Review
  states: "?mock=stock-failed" and "?mock=stock-changed" (the first save
  meets a change, the next one goes through).
*/
export async function adjustVendorStock(
  adjustment: StockAdjustment,
  seen: VendorStockOption[],
  scenario: string,
): Promise<AdjustVendorStockResult> {
  try {
    await mockLatency();
    if (scenario === "stock-failed") return { ok: false, code: "FAILED" };
    if (scenario === "stock-changed") {
      const now = meanwhile(seen);
      if (now.some((option, index) => option.reserved !== seen[index].reserved)) {
        return { ok: false, code: "STOCK_CHANGED", options: now };
      }
    }
    const options = seen.map((option) => {
      const change = adjustment.changes.find((item) => item.variant_id === option.id);
      const after = stockAfter(option, change?.delta ?? 0);
      return { ...option, ...after };
    });
    return { ok: true, data: { options } };
  } catch {
    return { ok: false, code: "FAILED" };
  }
}
