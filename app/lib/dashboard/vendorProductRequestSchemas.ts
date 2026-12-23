import * as z from "zod/mini";
import { storeIdSchema } from "@/app/lib/dashboard/vendorStoreSchemas";

/*
  What the browser sends to the /bff handlers of a product: the API's own field
  names (contracts/vendor.md, Catalog). Laravel checks the values; these only
  check that they can be sent on. `store_id` is the store the page shows.
*/

const optionFields = {
  sku: z.string(),
  attributes: z.record(z.string(), z.string()),
  price_cents: z.number(),
  compare_at_price_cents: z.optional(z.nullable(z.number())),
  position: z.optional(z.number()),
};

/** One option of a new product. Only a new option is given units. */
const newOptionSchema = z.object({ ...optionFields, on_hand: z.optional(z.number()) });

export const newProductSchema = z.object({
  store_id: storeIdSchema,
  name: z.string(),
  slug: z.optional(z.string()),
  description: z.optional(z.nullable(z.string())),
  category_id: z.number(),
  status: z.string(),
  variants: z.array(newOptionSchema),
});

export const productChangesSchema = z.object({
  store_id: storeIdSchema,
  name: z.optional(z.string()),
  slug: z.optional(z.string()),
  description: z.optional(z.nullable(z.string())),
  category_id: z.optional(z.number()),
  status: z.optional(z.string()),
});

export const newVariantSchema = z.extend(newOptionSchema, { store_id: storeIdSchema });

export const variantChangesSchema = z.object({
  store_id: storeIdSchema,
  sku: z.optional(optionFields.sku),
  attributes: z.optional(optionFields.attributes),
  price_cents: z.optional(optionFields.price_cents),
  compare_at_price_cents: optionFields.compare_at_price_cents,
  position: optionFields.position,
  status: z.optional(z.string()),
});

export const optionRenamesSchema = z.object({
  store_id: storeIdSchema,
  renames: z.array(z.object({ from: z.string(), to: z.string() })),
});

export const imageChangesSchema = z.object({
  store_id: storeIdSchema,
  alt_text: z.optional(z.nullable(z.string())),
  sort_order: z.optional(z.number()),
});

export const stockChangeSchema = z.object({
  store_id: storeIdSchema,
  changes: z.array(
    z.object({ variant_id: z.number(), delta: z.number(), on_hand_seen: z.number() }),
  ),
  note: z.optional(z.string()),
});
