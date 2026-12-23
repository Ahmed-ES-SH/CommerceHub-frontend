import * as z from "zod/mini";
import { orderStatuses, paymentStatuses } from "@/app/lib/global/orderTypes";
import { themeSchema, urlsSchema } from "@/app/lib/website/catalogSchemas";
import { checkoutUrlSchema } from "@/app/lib/website/checkoutUrl";

/*
  What the payment result page reads of an order (contracts/customer.md,
  OrderDetail). The other fields are dropped here.
*/

const orderItemSchema = z.object({
  variant_id: z.number(),
  product_name: z.string(),
  product_slug: z.string(),
  variant_label: z.string(),
  unit_price_cents: z.number(),
  quantity: z.number(),
  line_total_cents: z.number(),
  image: z.nullable(z.object({ urls: urlsSchema })),
});

/** A part is null when it was not given, or when the shopper may not see it (demo logins). */
const orderAddressSchema = z.object({
  recipient_name: z.nullable(z.string()),
  line1: z.nullable(z.string()),
  line2: z.nullable(z.string()),
  city: z.nullable(z.string()),
  state: z.nullable(z.string()),
  postal_code: z.nullable(z.string()),
  country: z.nullable(z.string()),
});

const paymentOrderSchema = z.object({
  number: z.string(),
  store: z.object({ slug: z.string(), name: z.string(), theme: themeSchema }),
  created_at: z.string(),
  status: z.enum(orderStatuses),
  payment_status: z.enum(paymentStatuses),
  subtotal_cents: z.number(),
  discount_cents: z.number(),
  shipping_cents: z.number(),
  tax_cents: z.number(),
  grand_total_cents: z.number(),
  items: z.array(orderItemSchema),
  shipping_address: orderAddressSchema,
  reserved_until: z.nullable(z.string()),
  checkout_url: z.nullable(checkoutUrlSchema),
});

export const apiPaymentOrderAnswerSchema = z.object({ data: paymentOrderSchema });

export type ApiPaymentOrder = z.infer<typeof paymentOrderSchema>;
export type ApiOrderAddress = z.infer<typeof orderAddressSchema>;
