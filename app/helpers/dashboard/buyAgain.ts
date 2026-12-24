import { getProductStock, type ProductStockRow } from "@/app/helpers/website/getProductStock";
import type { ShopperOrderItem } from "@/app/lib/global/orderTypes";
import { MAX_LINE_QUANTITY } from "@/app/lib/global/shopperCart/cartLines";
import { addToCart } from "@/app/lib/global/shopperCart/shopperCartStore";
import type { AddOutcome } from "@/app/lib/global/shopperCart/shopperCartTypes";

/** What became of one item of the order. */
export type BuyAgainOutcome =
  /** As many as were bought. */
  | { kind: "added" }
  /** Fewer than were bought, because that is all that can be added now. */
  | { kind: "fewer"; quantity: number }
  /** The cart has `quantity` of it now, and can't take more. */
  | { kind: "limited"; quantity: number }
  | { kind: "unavailable" }
  | { kind: "cartFull" }
  /** No usable answer, so nobody knows whether it is in the cart. */
  | { kind: "unconfirmed" };

export type BuyAgainLine = { item: ShopperOrderItem; outcome: BuyAgainOutcome };

function toOutcome(added: AddOutcome, sent: number, bought: number): BuyAgainOutcome {
  switch (added.kind) {
    case "added":
      return sent < bought ? { kind: "fewer", quantity: sent } : { kind: "added" };
    case "limited":
    case "cartFull":
      return added;
    case "soldOut":
    case "storeClosed":
      return { kind: "unavailable" };
    case "failed":
      return { kind: "unconfirmed" };
  }
}

/**
 * Puts what can still be bought of an order back in the cart. Null: the stock
 * couldn't be read, so nothing was added. The stock is asked first because the
 * cart drops its saved line of anything that is added while it is sold out.
 */
export async function buyAgain(items: ShopperOrderItem[]): Promise<BuyAgainLine[] | null> {
  let stock: ProductStockRow[];
  try {
    stock = await getProductStock(items.map((item) => item.variant_id), "normal");
  } catch {
    return null;
  }

  const lines: BuyAgainLine[] = [];
  for (const item of items) {
    const row = stock.find((entry) => entry.variant_id === item.variant_id);
    if (!row?.purchasable || row.available <= 0) {
      lines.push({ item, outcome: { kind: "unavailable" } });
      continue;
    }
    const quantity = Math.min(item.qty, row.available, MAX_LINE_QUANTITY);
    const added = await addToCart(item.variant_id, quantity);
    lines.push({ item, outcome: toOutcome(added, quantity, item.qty) });
  }
  return lines;
}
