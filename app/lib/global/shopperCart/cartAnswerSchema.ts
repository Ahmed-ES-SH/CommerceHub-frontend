import * as z from "zod/mini";
import { cartAdjustmentTypes } from "@/app/lib/global/cartTypes";
import { productIconSchema, storeThemeSchema } from "@/app/lib/global/catalogTypeSchemas";

/* The cart that /bff/cart and its neighbours answer with (cartTypes.ts). */

export const cartItemSchema = z.object({
  variantId: z.string(),
  productSlug: z.string(),
  productName: z.string(),
  variantTitle: z.string(),
  image: z.nullable(z.object({ url: z.string(), alt_text: z.string() })),
  icon: productIconSchema,
  quantity: z.number(),
  unitPriceCents: z.number(),
  compareAtPriceCents: z.nullable(z.number()),
  available: z.number(),
});

const cartStoreSchema = z.object({
  store: z.object({ slug: z.string(), name: z.string(), theme: storeThemeSchema }),
  canSell: z.boolean(),
  items: z.array(cartItemSchema),
  subtotalCents: z.number(),
});

export const cartAdjustmentSchema = z.object({
  variantId: z.string(),
  productName: z.nullable(z.string()),
  type: z.enum(cartAdjustmentTypes),
  from: z.number(),
  to: z.number(),
});

export const cartAnswerSchema = z.object({
  data: z.object({
    stores: z.array(cartStoreSchema),
    adjustments: z.array(cartAdjustmentSchema),
    itemCount: z.number(),
  }),
});
