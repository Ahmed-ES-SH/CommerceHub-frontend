import * as z from "zod/mini";
import { cartAdjustmentTypes } from "@/app/lib/global/cartTypes";
import { themeSchema, urlsSchema } from "@/app/lib/website/catalogSchemas";

/*
  The cart that Laravel sends (contracts/public.md, Cart preview). Every cart
  endpoint answers with this shape; cartMappers.ts turns it into cartTypes.ts.
*/

export const cartItemSchema = z.object({
  variant_id: z.number(),
  product_slug: z.string(),
  product_name: z.string(),
  variant_label: z.string(),
  quantity: z.number(),
  unit_price_cents: z.number(),
  compare_at_price_cents: z.nullable(z.number()),
  available: z.number(),
  image: z.nullable(z.object({ urls: urlsSchema })),
});

const cartStoreSchema = z.object({
  store: z.object({
    slug: z.string(),
    name: z.string(),
    can_sell: z.boolean(),
    theme: themeSchema,
  }),
  items: z.array(cartItemSchema),
  subtotal_cents: z.number(),
});

const cartAdjustmentSchema = z.object({
  variant_id: z.number(),
  product_name: z.nullable(z.string()),
  type: z.enum(cartAdjustmentTypes),
  from: z.number(),
  to: z.number(),
});

const cartSchema = z.object({
  stores: z.array(cartStoreSchema),
  adjustments: z.array(cartAdjustmentSchema),
  item_count: z.number(),
});

export const apiCartAnswerSchema = z.object({ data: cartSchema });

/*
  The lines a browser sends. Laravel checks the values; this only checks that
  they can be sent on.
*/
export const cartLinesSchema = z.array(
  z.object({ variant_id: z.number(), quantity: z.number() }),
);

export type ApiCart = z.infer<typeof cartSchema>;
export type ApiCartStore = z.infer<typeof cartStoreSchema>;
export type ApiCartItem = z.infer<typeof cartItemSchema>;
export type ApiCartAdjustment = z.infer<typeof cartAdjustmentSchema>;
