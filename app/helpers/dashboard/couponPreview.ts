import { activeVariants } from "@/app/helpers/dashboard/vendorIndex";
import type {
  Coupon,
  CouponCartExample,
  CouponDiscount,
  CouponExample,
  CouponExampleItem,
  CouponPreview,
  CouponReceipt,
  CouponRules,
} from "@/app/lib/dashboard/couponTypes";
import type { VendorProduct } from "@/app/lib/dashboard/vendorTypes";
import type { MockOrderRecord } from "@/app/lib/global/mockData/orders";
import { computeOrderMoney } from "@/app/lib/global/mockData/orders/define";

/*
  What a coupon does to a cart (build notes 20): the checkout preview of the
  coupons list and the two receipts of the coupon form.

  SWAP POINT: the API works both out with its own money rules, and this file
  goes. No endpoint is planned for them yet ("Both receipts for the example
  cart" in the notes).
*/

const MAX_EXAMPLE_QTY = 10;

/** Rounded once for the order, and never more than the items cost. */
function discountCents(coupon: CouponDiscount, subtotalCents: number): number {
  const discount =
    coupon.type === "percentage"
      ? Math.round((subtotalCents * coupon.percent_bps) / 10000)
      : coupon.amount_cents;
  return Math.min(discount, subtotalCents);
}

type ExampleCart =
  | { kind: "cart"; order_number: string | null; items: CouponExampleItem[] }
  | Extract<CouponExample, { kind: "no_products" | "below_minimum" }>;

/** The newest active product, as few pieces of it as reach the coupon's minimum. */
function exampleCart(minSubtotalCents: number | null, products: VendorProduct[]): ExampleCart {
  const product = products.find(
    (candidate) => candidate.status === "active" && activeVariants(candidate).length > 0,
  );
  if (!product) return { kind: "no_products" };

  const variant = activeVariants(product)[0];
  const minimum = minSubtotalCents ?? 0;
  const qty = Math.max(1, Math.ceil(minimum / variant.price_cents));
  if (qty > MAX_EXAMPLE_QTY) return { kind: "below_minimum", min_subtotal_cents: minimum };

  const item: CouponExampleItem = {
    id: variant.id,
    product_name: product.name,
    variant_title: variant.title,
    qty,
    line_total_cents: variant.price_cents * qty,
    image: product.images[0] ?? null,
    icon: product.icon,
  };
  return { kind: "cart", order_number: null, items: [item] };
}

function subtotalOf(items: CouponExampleItem[]): number {
  return items.reduce((sum, item) => sum + item.line_total_cents, 0);
}

/** The checkout preview of a coupon that no order holds yet. */
export function exampleCouponPreview(coupon: Coupon, products: VendorProduct[]): CouponPreview {
  const cart = exampleCart(coupon.min_subtotal_cents, products);
  if (cart.kind !== "cart") return { coupon, ...cart };
  const subtotal = subtotalOf(cart.items);
  return {
    coupon,
    kind: "example",
    totals: computeOrderMoney(subtotal, discountCents(coupon, subtotal)).totals,
  };
}

function receipt(subtotalCents: number, discount: number): CouponReceipt {
  const { totals, vendor_share_cents } = computeOrderMoney(subtotalCents, discount);
  return { totals, items_after_discount_cents: subtotalCents - discount, vendor_share_cents };
}

function shippingChange(
  without: CouponReceipt,
  withCoupon: CouponReceipt,
): CouponCartExample["shipping"] {
  if (withCoupon.totals.shipping_cents === 0) return "free";
  return without.totals.shipping_cents === 0 ? "lost" : "charged";
}

/** The cart of the coupon's last order, or else one made from the store's products. */
export function couponExample(
  rules: CouponRules,
  order: Pick<MockOrderRecord, "number" | "items" | "totals"> | null,
  products: VendorProduct[],
): CouponExample {
  const minimum = rules.min_subtotal_cents ?? 0;
  if (order && order.totals.subtotal_cents < minimum) {
    return {
      kind: "order_below_minimum",
      order_number: order.number,
      items: order.items,
      subtotal_cents: order.totals.subtotal_cents,
      min_subtotal_cents: minimum,
    };
  }

  const cart: ExampleCart = order
    ? { kind: "cart", order_number: order.number, items: order.items }
    : exampleCart(rules.min_subtotal_cents, products);
  if (cart.kind !== "cart") return cart;
  const subtotal = subtotalOf(cart.items);
  const without = receipt(subtotal, 0);
  const withCoupon = receipt(subtotal, discountCents(rules, subtotal));
  return {
    ...cart,
    without,
    with: withCoupon,
    shipping: shippingChange(without, withCoupon),
    difference_cents: withCoupon.totals.grand_total_cents - without.totals.grand_total_cents,
  };
}
