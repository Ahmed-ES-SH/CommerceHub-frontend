import {
  VENDOR_WRITE_TIMEOUT_MS,
  vendorWriteProblem,
  type VendorProductTarget,
  type VendorWriteProblem,
} from "@/app/helpers/dashboard/vendorWriteProblem";
import { sendToBff } from "@/app/helpers/global/sendToBff";
import {
  apiStockChangedDetailsSchema,
  apiStockRowsAnswerSchema,
} from "@/app/lib/dashboard/vendorProductSchemas";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";

export type AdjustVendorStockResult =
  | { ok: true; data: { options: VendorStockOption[] } }
  /** Nothing was saved: `options` hold the units as they are now. */
  | { ok: false; code: "STOCK_CHANGED"; options: VendorStockOption[] }
  | { ok: false; code: VendorWriteProblem };

export type StockAdjustment = VendorProductTarget & {
  /** The panel's options, with the units the seller is looking at. */
  options: VendorStockOption[];
  /** One signed change for each option, in the same order; 0 leaves it alone. */
  deltas: number[];
  note: string;
};

type Units = { variant_id: number; on_hand: number; reserved: number; available: number };

/** The options with the units the answer names; the others are as they were. */
function withUnits(options: VendorStockOption[], rows: Units[]): VendorStockOption[] {
  return options.map((option) => {
    const row = rows.find((each) => String(each.variant_id) === option.id);
    if (!row) return option;
    const { on_hand, reserved, available } = row;
    return { ...option, on_hand, reserved, available };
  });
}

/*
  Changes the units of several options of one product, all of them or none
  (POST /vendor/products/{id}/stock-adjustments). Each row says the units the
  seller saw, so a change that meets newer numbers is refused and a repeated
  one doesn't count twice.
*/
export async function adjustVendorStock({
  productId,
  storeId,
  locale,
  options,
  deltas,
  note,
}: StockAdjustment): Promise<AdjustVendorStockResult> {
  const changes = options
    .map((option, index) => ({
      variant_id: Number(option.id),
      delta: deltas[index],
      on_hand_seen: option.on_hand,
    }))
    .filter((change) => change.delta !== 0);
  const answer = await sendToBff({
    path: `/bff/vendor/products/${productId}/stock-adjustments`,
    // An empty note is not sent.
    body: { changes, store_id: storeId, note: note || undefined },
    locale,
    timeoutMs: VENDOR_WRITE_TIMEOUT_MS,
  });

  if (answer.kind === "ok") {
    const saved = apiStockRowsAnswerSchema.safeParse(answer.body);
    // The API said yes, so numbers that can't be read here are still a saved change.
    if (!saved.success) return { ok: false, code: "NO_ANSWER" };
    return { ok: true, data: { options: withUnits(options, saved.data.data) } };
  }
  if (answer.kind === "refused" && answer.code === "STOCK_CHANGED") {
    const now = apiStockChangedDetailsSchema.safeParse(answer.details);
    if (!now.success) return { ok: false, code: "FAILED" };
    return { ok: false, code: "STOCK_CHANGED", options: withUnits(options, now.data.variants) };
  }
  return { ok: false, code: vendorWriteProblem(answer) };
}
