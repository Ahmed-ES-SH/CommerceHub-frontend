import * as z from "zod/mini";
import { featuredStatuses } from "@/app/lib/dashboard/vendorProductSchemas";
import { vendorProductStatuses } from "@/app/lib/dashboard/vendorTypes";
import { orderStoreFields } from "@/app/lib/global/orderSchemas";
import { storeStatuses } from "@/app/lib/global/orderTypes";
import { cardImageSchema, categorySchema, paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The featured products as Laravel sends them to the admin (contracts/admin.md,
  Featured products). adminFeaturedMappers.ts turns them into
  adminFeaturedTypes.ts.
*/

const productSchema = z.object({
  id: z.int(),
  name: z.string(),
  description: z.nullable(z.string()),
  status: z.enum(vendorProductStatuses),
  featured_status: z.enum(featuredStatuses),
  featured_nominated_at: z.nullable(z.string()),
  featured_at: z.nullable(z.string()),
  price_from_cents: z.nullable(z.int()),
  has_price_range: z.boolean(),
  available: z.int(),
  category: categorySchema,
  image: z.nullable(cardImageSchema),
  store: z.object({ ...orderStoreFields, status: z.enum(storeStatuses) }),
});

export const apiAdminFeaturedListsSchema = z.object({
  data: z.object({
    nominated: z.array(productSchema),
    featured: z.array(productSchema),
  }),
  meta: z.object({ nominated_total: z.int() }),
});

export const apiAdminProductSearchSchema = z.object({
  data: z.array(productSchema),
  meta: paginationMetaSchema,
});

/* A decision. Only the id and the new status are read: the page reads the lists again. */
export const apiAdminFeaturedDecisionSchema = z.object({
  data: z.object({ id: z.int(), featured_status: z.enum(featuredStatuses) }),
});

export type ApiAdminFeaturedProduct = z.infer<typeof productSchema>;
export type ApiAdminFeaturedLists = z.infer<typeof apiAdminFeaturedListsSchema>;
export type ApiAdminProductSearch = z.infer<typeof apiAdminProductSearchSchema>;
