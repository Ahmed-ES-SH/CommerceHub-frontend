import * as z from "zod/mini";
import { fulfillmentStatuses, orderStatuses, paymentStatuses } from "@/app/lib/global/orderTypes";
import { cartItemSchema } from "@/app/lib/global/shopperCart/cartAnswerSchema";
import { couponTermsReasons } from "@/app/lib/website/checkoutTypes";
import { checkoutUrlSchema } from "@/app/lib/website/checkoutUrl";

/* What /bff/checkout and /bff/orders answer with (checkoutTypes.ts), as the browser checks it. */

const couponDiscountSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("percentage"), percentBps: z.int(), amountCents: z.null() }),
  z.object({ type: z.literal("fixed"), amountCents: z.int(), percentBps: z.null() }),
]);

const couponTermsFields = {
  code: z.string(),
  minSubtotalCents: z.nullable(z.int()),
  belowFreeShippingNotice: z.boolean(),
};

const quoteCouponSchema = z.union([
  z.intersection(
    couponDiscountSchema,
    z.discriminatedUnion("applied", [
      z.object({ ...couponTermsFields, applied: z.literal(true), reason: z.null() }),
      z.object({
        ...couponTermsFields,
        applied: z.literal(false),
        reason: z.enum(couponTermsReasons),
      }),
    ]),
  ),
  z.object({ code: z.string(), applied: z.literal(false), reason: z.literal("not_valid") }),
]);

export const quoteAnswerSchema = z.object({
  data: z.object({
    store: z.object({ slug: z.string(), name: z.string(), isDemo: z.boolean() }),
    items: z.array(cartItemSchema),
    totals: z.object({
      subtotalCents: z.number(),
      discountCents: z.number(),
      shippingCents: z.number(),
      taxCents: z.number(),
      grandTotalCents: z.number(),
    }),
    coupon: z.nullable(quoteCouponSchema),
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
