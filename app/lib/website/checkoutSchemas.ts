import * as z from "zod/mini";
import { fulfillmentStatuses, orderStatuses, paymentStatuses } from "@/app/lib/global/orderTypes";
import { cartItemSchema } from "@/app/lib/website/cartSchemas";
import { checkoutUrlSchema } from "@/app/lib/website/checkoutUrl";

/*
  What Laravel sends for checkout (contracts/customer.md, Checkout and
  orders); checkoutMappers.ts turns it into checkoutTypes.ts.
*/

const quoteSchema = z.object({
  store: z.object({ slug: z.string(), name: z.string() }),
  items: z.array(cartItemSchema),
  totals: z.object({
    subtotal_cents: z.number(),
    discount_cents: z.number(),
    shipping_cents: z.number(),
    tax_cents: z.number(),
    grand_total_cents: z.number(),
  }),
});

const startedCheckoutSchema = z.object({
  number: z.string(),
  checkout_url: checkoutUrlSchema,
  reserved_until: z.string(),
  reused: z.boolean(),
});

/* Also read from a whole order (abandon): the address and the rest are dropped here. */
const orderStateSchema = z.object({
  number: z.string(),
  status: z.enum(orderStatuses),
  payment_status: z.enum(paymentStatuses),
  fulfillment_status: z.enum(fulfillmentStatuses),
});

export const apiQuoteAnswerSchema = z.object({ data: quoteSchema });
export const apiStartedCheckoutAnswerSchema = z.object({ data: startedCheckoutSchema });
export const apiOrderStateAnswerSchema = z.object({ data: orderStateSchema });

/*
  What the browser sends to pay. Laravel checks the values and names the
  refused fields; this only checks that they can be sent on. Other fields are
  dropped.
*/
export const payBodySchema = z.object({
  shipping_address: z.object({
    recipient_name: z.string(),
    line1: z.string(),
    line2: z.optional(z.string()),
    city: z.string(),
    state: z.optional(z.string()),
    postal_code: z.string(),
    country: z.string(),
    phone: z.optional(z.string()),
  }),
});

export type ApiQuote = z.infer<typeof quoteSchema>;
export type ApiStartedCheckout = z.infer<typeof startedCheckoutSchema>;
export type ApiOrderState = z.infer<typeof orderStateSchema>;
