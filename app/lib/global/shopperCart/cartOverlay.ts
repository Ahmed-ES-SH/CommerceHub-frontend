import type { Cart, CartStore } from "@/app/lib/global/cartTypes";
import type { CartView, ShopperCartStore } from "@/app/lib/global/shopperCart/shopperCartTypes";

/** The quantity the shopper asked for, 0 for a removed line, undefined for an unchanged one. */
type AskedQuantity = (variantId: string) => number | undefined;

function overlayStore(group: CartStore, askedQuantity: AskedQuantity): ShopperCartStore {
  const items = group.items.map((item) => ({
    ...item,
    quantity: askedQuantity(item.variantId) ?? item.quantity,
  }));
  return {
    ...group,
    items: items.filter((item) => item.quantity > 0),
    updating: items.some((item, index) => item.quantity !== group.items[index].quantity),
  };
}

function unitsInStore(group: CartStore): number {
  return group.items.reduce((units, item) => units + item.quantity, 0);
}

/**
 * Lays what the shopper asked for over the last answer, so a click shows at
 * once. Only quantities and removed lines change: a subtotal stays Laravel's
 * last one, because the browser never computes money.
 */
export function overlayCart(
  cart: Cart,
  askedQuantity: AskedQuantity,
): Omit<CartView, "status" | "saving" | "reading" | "askedAt"> {
  const stores = cart.stores.map((group) => overlayStore(group, askedQuantity));
  const addedUnits = stores.reduce(
    (units, group, index) => units + unitsInStore(group) - unitsInStore(cart.stores[index]),
    0,
  );
  return {
    stores: stores.filter((group) => group.items.length > 0),
    count: cart.itemCount + addedUnits,
    noLongerSold: cart.adjustments.filter((adjustment) => askedQuantity(adjustment.variantId) !== 0),
  };
}
