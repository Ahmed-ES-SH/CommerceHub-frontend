import type { CartLine, CartState } from "@/app/lib/global/cartStore";
import type { ProductVariant } from "@/app/lib/global/catalogTypes";

/*
  The sample bags and the sample stock of the review states (research R6).
  They live here, away from resolveCart, so the cart rules can be read
  without the bags that show them.

  SWAP POINT: replace these bags with GET /cart and the store's stock with
  GET /variants/availability.
*/

/** Copper Kettle's bag of the review states: two mugs and a bowl. */
const copperKettleBag: CartLine[] = [
  { productSlug: "speckled-stoneware-mug", variantId: "3011", qty: 2 },
  { productSlug: "ramen-bowl", variantId: "3021", qty: 1 },
];

/**
 * The bag of the combined-carts and the problems states (build notes 1):
 * five items in three bags. The states differ in the stock, not in the bag:
 * only one mug is left, so its quantity drops from 2 to 1, and the beanie is
 * sold out.
 */
const sampleCart: CartState = {
  "copper-kettle": copperKettleBag,
  "northwind-knits": [
    { productSlug: "merino-hoodie", variantId: "1012", qty: 1 },
    { productSlug: "ribbed-wool-beanie", variantId: "1021", qty: 1 },
  ],
  "salt-lane-tea": [{ productSlug: "sencha-100-g-tin", variantId: "2011", qty: 1 }],
};

/** The bag of the not-enough-stock state: two bowls are wanted, one is left. */
const stockCart: CartState = {
  "copper-kettle": [
    { productSlug: "speckled-stoneware-mug", variantId: "3011", qty: 1 },
    { productSlug: "ramen-bowl", variantId: "3021", qty: 2 },
  ],
};

/** The bag of the coupon states: $322.00, so a discount crosses free shipping. */
const couponCart: CartState = {
  "copper-kettle": [
    { productSlug: "dinner-plates-set-of-4", variantId: "3031", qty: 4 },
    { productSlug: "ramen-bowl", variantId: "3021", qty: 1 },
  ],
};

/** The bag of the checkout states: three items, as the checkout page shows. */
const checkoutCart: CartState = {
  "copper-kettle": copperKettleBag,
};

const SCENARIO_CARTS: Record<string, CartState> = {
  merged: sampleCart,
  problems: sampleCart,
  "not-enough-stock": stockCart,
  coupon: couponCart,
  // The checkout states (build notes 3) each start from a bag of their own,
  // so the page has something to show.
  filled: checkoutCart,
  missing: checkoutCart,
  "payment-failed": checkoutCart,
  "opening-payment": checkoutCart,
  unavailable: checkoutCart,
  "coupon-applied": couponCart,
  "coupon-invalid": couponCart,
  "coupon-expired": couponCart,
  "coupon-minimum": couponCart,
  "coupon-used": couponCart,
  "coupon-limit": couponCart,
};

/** The bag a scenario starts from, or null when it starts from the shopper's own bag. */
export function seedCartFor(scenario: string): CartState | null {
  return SCENARIO_CARTS[scenario] ?? null;
}

/**
 * The sample bags of the other shops, for the payment result page. The shop
 * that was paid for is never among them: its items are in the order.
 */
export function sampleBagsWithout(storeSlug: string): CartState {
  return Object.fromEntries(
    Object.entries(sampleCart).filter(([slug]) => slug !== storeSlug),
  );
}

/** The stock a scenario pretends the store has, and whether the line can be sold. */
export function scenarioStock(
  line: CartLine,
  variant: ProductVariant,
  scenario: string,
): { available: number; purchasable: boolean } {
  if (scenario === "not-enough-stock" && line.productSlug === "ramen-bowl") {
    return { available: 1, purchasable: true };
  }
  if (scenario === "problems" && line.productSlug === "ribbed-wool-beanie") {
    return { available: 0, purchasable: false };
  }
  if (scenario === "problems" && line.productSlug === "speckled-stoneware-mug") {
    return { available: 1, purchasable: true };
  }
  return { available: variant.available, purchasable: variant.available > 0 };
}

/** A store a scenario closes, so its items stay in the bag and cannot be paid for. */
export function scenarioClosesStore(storeSlug: string, scenario: string): boolean {
  if (scenario === "unavailable") return true;
  return scenario === "problems" && storeSlug === "salt-lane-tea";
}
