import { z } from "zod";
import type { VendorStockOption } from "@/app/lib/dashboard/vendorTypes";

/*
  The Adjust stock form (build notes 5; data-model.md, StockAdjustment.delta:
  not 0, and never below what is reserved). A product with one option has a
  mode ("Add stock" or "Remove stock") and a number of units; a product with
  several has a signed change for each option. Both reach the API as the
  same thing: one signed delta for each option.
*/

export type StockMode = "add" | "remove";

export type StockAdjustValues = {
  mode: StockMode;
  /** One option: how many units, 0 or more. Several: one signed change per option. */
  amounts: number[];
  note: string;
};

/** The signed change of each option, which is what the API takes. */
export function deltasOf(
  values: Pick<StockAdjustValues, "mode" | "amounts">,
  optionCount: number,
): number[] {
  if (optionCount > 1) return values.amounts;
  return [values.mode === "remove" ? -values.amounts[0] : values.amounts[0]];
}

/**
  What a change leaves: the units in the shop, and the units shoppers can still
  buy. The shop never holds fewer than are reserved, so the panel shows that
  floor while the form refuses the change that would go below it.
*/
export function stockAfter(
  option: Pick<VendorStockOption, "on_hand" | "reserved">,
  delta: number,
): { on_hand: number; available: number } {
  const onHand = Math.max(option.reserved, option.on_hand + delta);
  return { on_hand: onHand, available: onHand - option.reserved };
}

/** The most that can be taken away: what shoppers can still buy, never what is reserved. */
export function removableUpTo(option: Pick<VendorStockOption, "available">): number {
  return Math.max(0, option.available);
}

export type StockAdjustMessages = {
  /** One option: "Enter how many to add or remove". Several: "Change at least one option". */
  nothing: string;
  notWhole: string;
  /** Says how many can go and why the rest cannot (the reserved units). */
  tooMany: (option: VendorStockOption) => string;
};

export function createStockAdjustSchema(options: VendorStockOption[], messages: StockAdjustMessages) {
  return z
    .object({
      mode: z.enum(["add", "remove"]),
      amounts: z.array(z.number().int({ error: messages.notWhole })).length(options.length),
      note: z.string(),
    })
    .superRefine((values, context) => {
      const deltas = deltasOf(values, options.length);
      deltas.forEach((delta, index) => {
        if (-delta <= removableUpTo(options[index])) return;
        context.addIssue({
          code: "custom",
          path: ["amounts", index],
          message: messages.tooMany(options[index]),
        });
      });
      // A change of nothing is no change; the message sits on the whole list of numbers.
      if (deltas.every((delta) => delta === 0)) {
        context.addIssue({ code: "custom", path: ["amounts"], message: messages.nothing });
      }
    });
}
