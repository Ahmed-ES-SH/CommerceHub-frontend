import * as z from "zod/mini";
import { apiProductImageSchema } from "@/app/lib/website/catalogSchemas";

/*
  What only the seller's Overview reads of Laravel's answers (contracts/vendor.md,
  Stats and Landing page). vendorStatsMappers.ts turns the numbers into
  vendorOverviewTypes.ts.
*/

const productFields = {
  product_id: z.int(),
  name: z.string(),
  image: z.nullable(apiProductImageSchema),
};

const statsSchema = z.object({
  revenue_cents: z.int(),
  best_sellers: z.array(z.object({ ...productFields, units_sold: z.int() })),
  low_stock: z.array(
    z.object({ ...productFields, variant_label: z.nullable(z.string()), available: z.int() }),
  ),
});

export const apiVendorStatsAnswerSchema = z.object({ data: statsSchema });

/** GET /api/vendor/page, of which the Overview needs one field. The builder reads it all. */
export const apiVendorPagePublishedSchema = z.object({
  data: z.object({ is_published_by_seller: z.boolean() }),
});

export type ApiVendorStats = z.infer<typeof statsSchema>;
