import { findProduct, storeBySlug, storeRef } from "@/app/helpers/website/catalogIndex";
import type { CartItem, CartStore } from "@/app/lib/global/cartTypes";

/*
  The sample bags of the checkout's review states (research R6) and of the
  payment result, in the shape /bff/cart sends, so they go through the same
  components as a real bag. The shopper's own cart never gets in here.
*/

type SampleLine = {
  productSlug: string;
  variantId: string;
  quantity: number;
  /** The stock the state pretends is left; the sample catalogue's when it is left out. */
  available?: number;
};

type SampleBag = {
  storeSlug: string;
  /** The state pretends the store is closed: its items stay in the bag and cannot be paid for. */
  isClosed?: boolean;
  lines: SampleLine[];
};

/** Copper Kettle's bag of most review states: two mugs and a bowl. */
const copperKettleBag: SampleBag = {
  storeSlug: "copper-kettle",
  lines: [
    { productSlug: "speckled-stoneware-mug", variantId: "3011", quantity: 2 },
    { productSlug: "ramen-bowl", variantId: "3021", quantity: 1 },
  ],
};

/**
 * The bags of the combined-carts state (build notes 1): five products in three
 * bags. The payment result takes the bags of the other shops from it.
 */
const mergedBags: SampleBag[] = [
  copperKettleBag,
  {
    storeSlug: "northwind-knits",
    lines: [
      { productSlug: "merino-hoodie", variantId: "1012", quantity: 1 },
      { productSlug: "ribbed-wool-beanie", variantId: "1021", quantity: 1 },
    ],
  },
  {
    storeSlug: "salt-lane-tea",
    lines: [{ productSlug: "sencha-100-g-tin", variantId: "2011", quantity: 1 }],
  },
];

/** The bag of the not-enough-stock state: two bowls are wanted, one is left. */
const stockBag: SampleBag = {
  storeSlug: "copper-kettle",
  lines: [
    { productSlug: "speckled-stoneware-mug", variantId: "3011", quantity: 1 },
    { productSlug: "ramen-bowl", variantId: "3021", quantity: 2, available: 1 },
  ],
};

/** The bag of the coupon states: $322.00, so a discount crosses free shipping. */
const couponBag: SampleBag = {
  storeSlug: "copper-kettle",
  lines: [
    { productSlug: "dinner-plates-set-of-4", variantId: "3031", quantity: 4 },
    { productSlug: "ramen-bowl", variantId: "3021", quantity: 1 },
  ],
};

const SCENARIO_BAGS: Partial<Record<string, SampleBag[]>> = {
  filled: [copperKettleBag],
  missing: [copperKettleBag],
  "payment-failed": [copperKettleBag],
  "opening-payment": [copperKettleBag],
  "not-enough-stock": [stockBag],
  unavailable: [{ ...copperKettleBag, isClosed: true }],
  empty: [],
  merged: mergedBags,
  coupon: [couponBag],
  "coupon-applied": [couponBag],
  "coupon-invalid": [couponBag],
  "coupon-expired": [couponBag],
  "coupon-minimum": [couponBag],
  "coupon-used": [couponBag],
  "coupon-limit": [couponBag],
};

/** What the combined-carts state says that the merge changed. */
export const sampleMergeAdjustments = [{ productName: "Speckled stoneware mug", quantity: 2 }];

function toItem(storeSlug: string, line: SampleLine): CartItem {
  const product = findProduct(storeSlug, line.productSlug);
  const variant = product?.variants.find((candidate) => candidate.id === line.variantId);
  if (!product || !variant) throw new Error(`Unknown sample item "${line.productSlug}" (${line.variantId})`);
  return {
    variantId: variant.id,
    productSlug: product.slug,
    productName: product.name,
    variantTitle: variant.title,
    image: product.images[0] ?? null,
    icon: product.icon,
    quantity: line.quantity,
    unitPriceCents: variant.price_cents,
    compareAtPriceCents: variant.compare_at_price_cents,
    available: line.available ?? variant.available,
  };
}

function toCartStore({ storeSlug, isClosed, lines }: SampleBag): CartStore {
  const store = storeBySlug.get(storeSlug);
  if (!store) throw new Error(`Unknown store "${storeSlug}"`);
  const items = lines.map((line) => toItem(storeSlug, line));
  return {
    store: storeRef(store),
    canSell: !isClosed,
    items,
    // As Laravel counts it: only the units that are in stock.
    subtotalCents: items.reduce(
      (cents, item) => cents + item.unitPriceCents * Math.min(item.quantity, item.available),
      0,
    ),
  };
}

/** The sample bags of a scenario, or null when the page shows the shopper's own. */
export function sampleBagsFor(scenario: string): CartStore[] | null {
  return SCENARIO_BAGS[scenario]?.map(toCartStore) ?? null;
}

/**
 * The sample bags of the other shops, for the payment result page. The shop
 * that was paid for is never among them: its items are in the order.
 */
export function sampleBagsWithout(storeSlug: string): CartStore[] {
  return mergedBags.filter((bag) => bag.storeSlug !== storeSlug).map(toCartStore);
}
