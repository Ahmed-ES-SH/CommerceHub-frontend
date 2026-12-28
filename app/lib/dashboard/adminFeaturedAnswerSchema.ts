import * as z from "zod/mini";
import type {
  AdminFeaturedDecisionAnswer,
  AdminFeaturedSearchAnswer,
} from "@/app/lib/dashboard/adminFeaturedTypes";
import { featuredStatuses } from "@/app/lib/dashboard/vendorProductSchemas";
import { vendorProductStatuses } from "@/app/lib/dashboard/vendorTypes";
import { productIconSchema, storeThemeSchema } from "@/app/lib/global/catalogTypeSchemas";
import { storeStatuses } from "@/app/lib/global/orderTypes";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The browser's check of what /bff answers about featured products: the search
  and a decision, both as adminFeaturedTypes.ts describes them.
*/

const imageSchema = z.object({
  id: z.string(),
  url: z.string(),
  alt_text: z.string(),
  width: z.number(),
  height: z.number(),
  sort_order: z.number(),
});

const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.nullable(z.string()),
  price_from_cents: z.nullable(z.int()),
  available: z.int(),
  category_name: z.string(),
  has_price_range: z.boolean(),
  image: z.nullable(imageSchema),
  icon: productIconSchema,
  status: z.enum(vendorProductStatuses),
  store: z.object({
    id: z.string(),
    slug: z.string(),
    name: z.string(),
    status: z.enum(storeStatuses),
    theme: storeThemeSchema,
    logo: z.nullable(z.object({ urls: z.string() })),
  }),
  featured_status: z.enum(featuredStatuses),
  featured_nominated_at: z.nullable(z.string()),
  featured_at: z.nullable(z.string()),
});

export const adminFeaturedSearchAnswerSchema: z.ZodMiniType<AdminFeaturedSearchAnswer> = z.object({
  data: z.array(productSchema),
  meta: paginationMetaSchema,
});

export const adminFeaturedDecisionAnswerSchema: z.ZodMiniType<AdminFeaturedDecisionAnswer> = z.object({
  data: z.object({ id: z.string(), featured_status: z.enum(featuredStatuses) }),
});
