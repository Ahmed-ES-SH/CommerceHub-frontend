import * as z from "zod/mini";
import { storeStatuses } from "@/app/lib/global/orderTypes";
import { themeSchema, urlsSchema } from "@/app/lib/website/catalogSchemas";

/*
  The seller's own store as Laravel sends it (contracts/vendor.md, Store). The
  server checks Laravel's answers with these, and /bff passes them on in the
  same shape, so the browser checks its answers with them too.
*/

const storeActorTypes = ["vendor", "admin", "system"] as const;

export const apiVendorStoreSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  description: z.nullable(z.string()),
  status: z.enum(storeStatuses),
  /** Why the store was rejected or suspended: the admin's own words. */
  rejection_reason: z.nullable(z.string()),
  submitted_at: z.nullable(z.string()),
  reviewed_at: z.nullable(z.string()),
  logo: z.nullable(z.object({ key: z.string(), urls: urlsSchema })),
  initials: z.string(),
  theme: themeSchema,
  can_sell: z.boolean(),
  is_writable: z.boolean(),
  status_reason: z.nullable(z.string()),
  /** The store has orders or money records, so it can't be deleted. */
  has_history: z.boolean(),
  product_count: z.number(),
  /** When a rejected store may be sent again, once it was sent too often. */
  resubmit_available_at: z.nullable(z.string()),
});

const storeHistoryEntrySchema = z.object({
  from: z.nullable(z.enum(storeStatuses)),
  to: z.enum(storeStatuses),
  actor_type: z.enum(storeActorTypes),
  reason: z.nullable(z.string()),
  at: z.nullable(z.string()),
});

/** Whether a web address is free, and the one to take when it isn't. */
export const apiSlugCheckSchema = z.object({
  slug: z.string(),
  available: z.boolean(),
  suggestion: z.nullable(z.string()),
});

export const apiVendorStoreAnswerSchema = z.object({ data: apiVendorStoreSchema });
export const apiStoreHistoryAnswerSchema = z.object({ data: z.array(storeHistoryEntrySchema) });
export const apiSlugCheckAnswerSchema = z.object({ data: apiSlugCheckSchema });

/** The id of the store the page shows. Laravel compares it with the seller's own. */
export const storeIdSchema = z.int().check(z.positive());

/** The body of a change that carries nothing but the store it is meant for. */
export const storeTargetSchema = z.object({ store_id: storeIdSchema });

/** The look a seller picks: a color and one of the typefaces. Laravel checks the values. */
export const themeChoiceSchema = z.object({
  primary_color: z.string(),
  font: z.string(),
});

export type ApiVendorStore = z.infer<typeof apiVendorStoreSchema>;
export type ApiStoreHistoryEntry = z.infer<typeof storeHistoryEntrySchema>;
export type ApiSlugCheck = z.infer<typeof apiSlugCheckSchema>;
export type ThemeChoice = z.infer<typeof themeChoiceSchema>;
