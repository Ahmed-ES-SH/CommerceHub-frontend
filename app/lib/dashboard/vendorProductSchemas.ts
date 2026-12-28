import * as z from "zod/mini";
import { vendorProductStatuses } from "@/app/lib/dashboard/vendorTypes";
import { apiProductImageSchema } from "@/app/lib/website/catalogSchemas";

/*
  The seller's products as Laravel sends them (contracts/vendor.md, Catalog).
  The server checks Laravel's answers with these, and /bff passes a change's
  answer on in the same shape, so the browser checks it with them too.
*/

export const featuredStatuses = ["none", "nominated", "approved", "rejected"] as const;
/** The movements that change the stock on hand (`on_hand_changed=1`). */
const onHandMovementTypes = ["commit", "restock", "adjustment"] as const;

// A product without options has no attributes, which PHP writes as [].
const noAttributesSchema = z.pipe(
  z.tuple([]),
  z.transform((): Record<string, string> => ({})),
);
const attributesSchema = z.union([
  z.record(z.string(), z.union([z.string(), z.number()])),
  noAttributesSchema,
]);

const stockFields = {
  on_hand: z.number(),
  reserved: z.number(),
  available: z.number(),
};

const apiVendorVariantSchema = z.object({
  id: z.number(),
  sku: z.string(),
  attributes: attributesSchema,
  price_cents: z.number(),
  compare_at_price_cents: z.nullable(z.number()),
  ...stockFields,
  status: z.enum(["active", "archived"]),
  position: z.number(),
});

const apiStockRowSchema = z.object({
  variant_id: z.number(),
  /** "Red / M", or "" for a product without options. */
  variant_label: z.string(),
  sku: z.string(),
  ...stockFields,
});

const productFields = {
  id: z.number(),
  category_id: z.number(),
  name: z.string(),
  slug: z.string(),
  description: z.nullable(z.string()),
  status: z.enum(vendorProductStatuses),
  featured_status: z.enum(featuredStatuses),
};

const apiVendorProductSchema = z.object({
  ...productFields,
  variants: z.array(apiVendorVariantSchema),
  images: z.array(apiProductImageSchema),
});

const apiVendorProductSummarySchema = z.object({
  ...productFields,
  price_from_cents: z.nullable(z.number()),
  price_to_cents: z.nullable(z.number()),
  compare_at_from_cents: z.nullable(z.number()),
  ...stockFields,
  variants_count: z.number(),
  low_stock: z.boolean(),
  sold_out: z.boolean(),
  image: z.nullable(apiProductImageSchema),
  stock_rows: z.array(apiStockRowSchema),
});

const apiStockMovementSchema = z.object({
  id: z.number(),
  variant_id: z.number(),
  type: z.enum(onHandMovementTypes),
  on_hand_delta: z.number(),
  on_hand_after: z.number(),
  note: z.nullable(z.string()),
  created_at: z.string(),
});

const pageFields = {
  current_page: z.number(),
  last_page: z.number(),
  per_page: z.number(),
  total: z.number(),
};

const countsSchema = z.object({
  all: z.number(),
  active: z.number(),
  draft: z.number(),
  archived: z.number(),
  low_stock: z.number(),
  sold_out: z.number(),
});

export const apiVendorProductListSchema = z.object({
  data: z.array(apiVendorProductSummarySchema),
  meta: z.object({ ...pageFields, counts: countsSchema }),
});

export const apiStockMovementListSchema = z.object({
  data: z.array(apiStockMovementSchema),
  meta: z.object(pageFields),
});

export const apiVendorProductAnswerSchema = z.object({ data: apiVendorProductSchema });
export const apiVendorVariantAnswerSchema = z.object({ data: apiVendorVariantSchema });
export const apiVendorImageAnswerSchema = z.object({ data: apiProductImageSchema });
export const apiStockRowsAnswerSchema = z.object({ data: z.array(apiStockRowSchema) });

/** The `details` of 409 STOCK_CHANGED: the numbers as they are now. */
export const apiStockChangedDetailsSchema = z.object({
  variants: z.array(z.object({ variant_id: z.number(), ...stockFields })),
});

export type ApiVendorProduct = z.infer<typeof apiVendorProductSchema>;
export type ApiVendorProductSummary = z.infer<typeof apiVendorProductSummarySchema>;
export type ApiVendorVariant = z.infer<typeof apiVendorVariantSchema>;
export type ApiStockRow = z.infer<typeof apiStockRowSchema>;
export type ApiStockMovement = z.infer<typeof apiStockMovementSchema>;
