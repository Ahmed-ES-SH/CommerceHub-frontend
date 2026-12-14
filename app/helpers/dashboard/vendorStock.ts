import { LOW_STOCK_MAX } from "@/app/lib/dashboard/vendorConstants";
import type {
  VendorProductStatus,
  VendorProductSummary,
  VendorStockOption,
} from "@/app/lib/dashboard/vendorTypes";

/*
  The stock rules of the products list, in one place so the server's list and
  the page after a stock change cannot disagree. No sample data lives here,
  so the browser may import it.
*/

export type StockSummary = Pick<
  VendorProductSummary,
  "on_hand" | "reserved" | "available" | "low_stock" | "sold_out" | "low_options"
>;

/** The units of a product and the warnings of its row; only a product on sale warns. */
export function stockSummary(
  status: VendorProductStatus,
  options: VendorStockOption[],
): StockSummary {
  const onSale = status === "active";
  const lowOptions = onSale
    ? options.filter((option) => option.available > 0 && option.available <= LOW_STOCK_MAX)
    : [];
  return {
    on_hand: options.reduce((sum, option) => sum + option.on_hand, 0),
    reserved: options.reduce((sum, option) => sum + option.reserved, 0),
    available: options.reduce((sum, option) => sum + option.available, 0),
    low_stock: lowOptions.length > 0,
    sold_out: onSale && options.every((option) => option.available === 0),
    low_options: lowOptions,
  };
}

/** The four numbers above the filters (build notes 5): what each counts, for one product. */
export type ShelfFlags = { on_sale: number; low: number; sold_out: number; drafts: number };

export function shelfFlags(
  product: Pick<VendorProductSummary, "status" | "low_stock" | "sold_out">,
): ShelfFlags {
  return {
    on_sale: product.status === "active" ? 1 : 0,
    low: product.low_stock ? 1 : 0,
    sold_out: product.sold_out ? 1 : 0,
    drafts: product.status === "draft" ? 1 : 0,
  };
}

/** The four numbers with one product's flags added (sign 1) or taken away (sign -1). */
export function shiftShelf(total: ShelfFlags, flags: ShelfFlags, sign: 1 | -1): ShelfFlags {
  return {
    on_sale: total.on_sale + sign * flags.on_sale,
    low: total.low + sign * flags.low,
    sold_out: total.sold_out + sign * flags.sold_out,
    drafts: total.drafts + sign * flags.drafts,
  };
}
