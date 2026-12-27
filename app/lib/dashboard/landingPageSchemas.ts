import * as z from "zod/mini";
import { apiPageGoodsSchema, cardImageSchema, categorySchema } from "@/app/lib/website/catalogSchemas";

/*
  The shapes of the seller's landing page as Laravel sends them
  (contracts/vendor.md, Landing page). A section is left unchecked here, so
  one odd section never fails the whole answer; storePageMappers.ts checks
  them one by one.
*/

/** The page as the two writes answer it: `VendorPage`, without the goods. */
export const apiSavedPageSchema = z.object({
  draft_sections: z.array(z.unknown()),
  published_sections: z.array(z.unknown()),
  schema_version: z.number(),
  published_at: z.nullable(z.string()),
  draft_version: z.number(),
  draft_saved_at: z.nullable(z.string()),
});

/** The goods of the builder, with the picks that shoppers can't see. */
const vendorGoodsSchema = z.extend(apiPageGoodsSchema, {
  hidden_products: z.array(
    z.object({
      id: z.number(),
      name: z.string(),
      status: z.enum(["draft", "archived"]),
      image: z.nullable(cardImageSchema),
    }),
  ),
  unused_categories: z.array(categorySchema),
});

export const apiSavedPageAnswerSchema = z.object({
  data: apiSavedPageSchema,
});

/** GET /api/vendor/page. */
export const apiVendorPageAnswerSchema = z.object({
  data: z.extend(apiSavedPageSchema, { goods: vendorGoodsSchema }),
});

export type ApiSavedPage = z.infer<typeof apiSavedPageSchema>;
export type ApiVendorPage = z.infer<typeof apiVendorPageAnswerSchema>["data"];
