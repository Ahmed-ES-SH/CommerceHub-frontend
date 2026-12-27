import * as z from "zod/mini";
import { couponDiscountSchema } from "@/app/lib/global/couponDiscountSchema";
import { fullOrderFields, orderItemSchema } from "@/app/lib/global/orderSchemas";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The seller's coupons as Laravel sends them (contracts/vendor.md, Coupons).
  The server checks Laravel's answers with these, and /bff passes them on in
  the same shape, so the browser checks them with them too.
  vendorCouponMappers.ts turns them into couponTypes.ts.

  Laravel's `status` is not read: couponStatus() works it out from the same
  fields, so it also follows a change made on screen.
*/

const apiCouponSchema = z.intersection(
  couponDiscountSchema,
  z.object({
    id: z.int(),
    code: z.string(),
    min_subtotal_cents: z.nullable(z.int()),
    starts_at: z.nullable(z.string()),
    expires_at: z.nullable(z.string()),
    usage_limit: z.nullable(z.int()),
    used_count: z.int(),
    is_active: z.boolean(),
  }),
);

/** One coupon asked for by its id also says when it was last used. */
const apiSavedCouponSchema = z.intersection(
  apiCouponSchema,
  z.object({ last_used_at: z.nullable(z.string()) }),
);

const totalsSchema = z.object({
  subtotal_cents: fullOrderFields.subtotal_cents,
  discount_cents: fullOrderFields.discount_cents,
  shipping_cents: fullOrderFields.shipping_cents,
  tax_cents: fullOrderFields.tax_cents,
  grand_total_cents: fullOrderFields.grand_total_cents,
});

const lastUseSchema = z.object({
  coupon: apiCouponSchema,
  order_number: z.string(),
  placed_at: z.string(),
  customer_name: z.string(),
  discount_cents: z.int(),
  items: z.array(orderItemSchema),
});

const previewSchema = z.discriminatedUnion("kind", [
  z.object({ coupon: apiCouponSchema, kind: z.enum(["order", "example"]), totals: totalsSchema }),
  z.object({ coupon: apiCouponSchema, kind: z.literal("no_products") }),
  z.object({ coupon: apiCouponSchema, kind: z.literal("below_minimum"), min_subtotal_cents: z.int() }),
]);

export const apiVendorCouponListSchema = z.object({
  data: z.array(apiCouponSchema),
  meta: z.object({
    ...paginationMetaSchema.shape,
    counts: z.object({
      active: z.int(),
      scheduled: z.int(),
      limit_reached: z.int(),
      expired: z.int(),
      off: z.int(),
    }),
    total_all: z.int(),
    now: z.string(),
    newest_active: z.nullable(apiCouponSchema),
    last_use: z.nullable(lastUseSchema),
    preview: z.nullable(previewSchema),
  }),
});

const exampleItemSchema = z.pick(orderItemSchema, {
  variant_id: true,
  product_name: true,
  variant_label: true,
  quantity: true,
  line_total_cents: true,
  image: true,
});

const receiptSchema = z.object({
  totals: totalsSchema,
  items_after_discount_cents: z.int(),
  vendor_share_cents: z.int(),
});

const exampleSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("cart"),
    order_number: z.nullable(z.string()),
    items: z.array(exampleItemSchema),
    without: receiptSchema,
    with: receiptSchema,
    shipping: z.enum(["lost", "charged", "free"]),
    difference_cents: z.int(),
  }),
  z.object({
    kind: z.literal("order_below_minimum"),
    order_number: z.string(),
    items: z.array(exampleItemSchema),
    subtotal_cents: z.int(),
    min_subtotal_cents: z.int(),
  }),
  z.object({ kind: z.literal("no_products") }),
  z.object({ kind: z.literal("below_minimum"), min_subtotal_cents: z.int() }),
]);

/** POST, PATCH, and a DELETE that turned the coupon off instead. */
export const apiVendorCouponAnswerSchema = z.object({ data: apiCouponSchema });
export const apiSavedCouponAnswerSchema = z.object({ data: apiSavedCouponSchema });
export const apiCouponExampleAnswerSchema = z.object({ data: exampleSchema });

/** `details` of COUPON_LIMIT_TOO_LOW. */
export const apiCouponLimitDetailsSchema = z.object({ used_count: z.int() });

export type ApiVendorCoupon = z.infer<typeof apiCouponSchema>;
export type ApiSavedCoupon = z.infer<typeof apiSavedCouponSchema>;
export type ApiVendorCouponList = z.infer<typeof apiVendorCouponListSchema>;
export type ApiCouponExample = z.infer<typeof exampleSchema>;
