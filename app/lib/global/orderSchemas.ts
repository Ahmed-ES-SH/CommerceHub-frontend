import * as z from "zod/mini";
import {
  fulfillmentStatuses,
  orderActorTypes,
  orderHistoryReasons,
  orderStatuses,
  paymentStatuses,
} from "@/app/lib/global/orderTypes";
import { themeSchema, urlsSchema } from "@/app/lib/website/catalogSchemas";

/*
  The order shapes that the shopper's, the seller's and the admin's answers
  share (contracts/customer.md, Order shapes).
*/

const standingFields = {
  status: z.enum(orderStatuses),
  payment_status: z.enum(paymentStatuses),
  fulfillment_status: z.enum(fulfillmentStatuses),
};

/** What every order answer holds, a row of a list too. */
export const orderHeaderFields = {
  number: z.string(),
  created_at: z.string(),
  ...standingFields,
};

const orderImageSchema = z.nullable(z.object({ urls: urlsSchema }));

export const orderItemSchema = z.object({
  product_id: z.int(),
  variant_id: z.int(),
  product_name: z.string(),
  variant_label: z.string(),
  sku: z.string(),
  unit_price_cents: z.int(),
  quantity: z.int(),
  line_total_cents: z.int(),
  product_slug: z.string(),
  image: orderImageSchema,
});

export const firstItemSchema = z.object({ product_name: z.string(), image: orderImageSchema });

const orderAddressSchema = z.object({
  recipient_name: z.string(),
  line1: z.nullable(z.string()),
  line2: z.nullable(z.string()),
  city: z.string(),
  state: z.nullable(z.string()),
  postal_code: z.nullable(z.string()),
  country: z.string(),
  phone: z.nullable(z.string()),
});

/** What one order in full adds to the header, without its history. */
export const fullOrderFields = {
  subtotal_cents: z.int(),
  discount_cents: z.int(),
  shipping_cents: z.int(),
  tax_cents: z.int(),
  grand_total_cents: z.int(),
  coupon_code: z.nullable(z.string()),
  paid_at: z.nullable(z.string()),
  refunded_at: z.nullable(z.string()),
  shipped_at: z.nullable(z.string()),
  delivered_at: z.nullable(z.string()),
  items: z.array(orderItemSchema),
  shipping_address: orderAddressSchema,
};

const historyFields = {
  id: z.int(),
  save_id: z.int(),
  actor_type: z.enum(orderActorTypes),
  reason: z.nullable(z.enum(orderHistoryReasons)),
  at: z.string(),
};

export const historyEntrySchema = z.discriminatedUnion("axis", [
  z.object({
    ...historyFields,
    axis: z.literal("status"),
    from: z.nullable(z.enum(orderStatuses)),
    to: z.enum(orderStatuses),
  }),
  z.object({
    ...historyFields,
    axis: z.literal("payment_status"),
    from: z.nullable(z.enum(paymentStatuses)),
    to: z.enum(paymentStatuses),
  }),
  z.object({
    ...historyFields,
    axis: z.literal("fulfillment_status"),
    from: z.nullable(z.enum(fulfillmentStatuses)),
    to: z.enum(fulfillmentStatuses),
  }),
]);

/** A store's look, as the order answers send it. */
export const orderStoreFields = {
  id: z.int(),
  slug: z.string(),
  name: z.string(),
  theme: themeSchema,
  logo: z.nullable(z.object({ urls: urlsSchema })),
};

export type ApiOrderHeader = z.infer<z.ZodMiniObject<typeof orderHeaderFields>>;
export type ApiFullOrder = ApiOrderHeader & z.infer<z.ZodMiniObject<typeof fullOrderFields>>;
export type ApiOrderItem = z.infer<typeof orderItemSchema>;
export type ApiFirstItem = z.infer<typeof firstItemSchema>;
export type ApiHistoryEntry = z.infer<typeof historyEntrySchema>;
export type ApiOrderStore = z.infer<z.ZodMiniObject<typeof orderStoreFields>>;
