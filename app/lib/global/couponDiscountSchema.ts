import * as z from "zod/mini";

/*
  What a coupon takes off, as Laravel sends it, to the seller and to the
  shopper's quote: the value of one type, and null for the other.
*/
export const couponDiscountSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("percentage"), percent_bps: z.int(), amount_cents: z.null() }),
  z.object({ type: z.literal("fixed"), amount_cents: z.int(), percent_bps: z.null() }),
]);
