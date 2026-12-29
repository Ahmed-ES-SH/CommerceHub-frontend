import * as z from "zod/mini";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/* The seller's subscribers as Laravel sends them (contracts/vendor.md, Newsletter subscribers). */

/** GET /api/vendor/newsletter-subscribers. */
export const apiVendorSubscriberListSchema = z.object({
  data: z.array(z.object({ id: z.int(), email: z.string(), subscribed_at: z.string() })),
  meta: z.object({
    ...paginationMetaSchema.shape,
    total_all: z.int(),
    latest_at: z.nullable(z.string()),
    hides_people: z.boolean(),
  }),
});

export type ApiVendorSubscriberList = z.infer<typeof apiVendorSubscriberListSchema>;
