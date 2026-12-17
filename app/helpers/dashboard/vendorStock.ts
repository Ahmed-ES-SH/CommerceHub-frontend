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
