import * as z from "zod/mini";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import { storeThemeSchema } from "@/app/lib/global/catalogTypeSchemas";
import { storeStatuses } from "@/app/lib/global/orderTypes";

/*
  The browser's check of what /bff answers to a decision about a store: the
  store as the details page shows it (adminStoreMappers.ts).
*/

const historyEntrySchema = z.object({
  id: z.string(),
  action: z.enum(["submitted", "resubmitted", "approved", "rejected", "suspended", "reactivated"]),
  actor: z.object({ kind: z.enum(["vendor", "admin", "system"]), name: z.nullable(z.string()) }),
  at: z.string(),
  reason: z.nullable(z.string()),
});

const windowPhotoSchema = z.object({
  id: z.string(),
  url: z.string(),
  alt_text: z.string(),
  width: z.int(),
  height: z.int(),
  sort_order: z.int(),
});

const storeDetailsSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  initials: z.string(),
  status: z.enum(storeStatuses),
  description: z.string(),
  theme: storeThemeSchema,
  logo: z.nullable(z.object({ urls: z.string() })),
  owner: z.object({ id: z.string(), name: z.string(), email: z.string(), is_hidden: z.boolean() }),
  ever_approved: z.boolean(),
  product_count: z.int(),
  order_count: z.int(),
  subscriber_count: z.int(),
  status_history: z.array(historyEntrySchema),
  balance: z.object({ available_cents: z.int(), pending_cents: z.int(), paid_out_cents: z.int() }),
  window_photos: z.array(windowPhotoSchema),
  updated_at: z.string(),
});

export const adminStoreAnswerSchema: z.ZodMiniType<{ data: AdminStoreDetails }> = z.object({
  data: storeDetailsSchema,
});
