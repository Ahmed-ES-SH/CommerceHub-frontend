import * as z from "zod/mini";
import { fulfillmentStatuses, orderStatuses, paymentStatuses } from "@/app/lib/global/orderTypes";
import { cartItemSchema } from "@/app/lib/global/shopperCart/cartAnswerSchema";
import { checkoutUrlSchema } from "@/app/lib/website/checkoutUrl";

/* What /bff/checkout and /bff/orders answer with (checkoutTypes.ts), as the browser checks it. */

export const quoteAnswerSchema = z.object({
  data: z.object({
    store: z.object({ slug: z.string(), name: z.string() }),
    items: z.array(cartItemSchema),
    totals: z.object({
      subtotalCents: z.number(),
      discountCents: z.number(),
      shippingCents: z.number(),
      taxCents: z.number(),
      grandTotalCents: z.number(),
    }),
  }),
});

export const startedCheckoutAnswerSchema = z.object({
  data: z.object({
    number: z.string(),
    checkoutUrl: checkoutUrlSchema,
    reservedUntil: z.string(),
    reused: z.boolean(),
  }),
});

export const orderStateAnswerSchema = z.object({
  data: z.object({
    number: z.string(),
    status: z.enum(orderStatuses),
    paymentStatus: z.enum(paymentStatuses),
    fulfillmentStatus: z.enum(fulfillmentStatuses),
  }),
});
