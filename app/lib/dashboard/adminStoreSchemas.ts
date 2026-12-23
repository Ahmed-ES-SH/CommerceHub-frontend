import * as z from "zod/mini";
import { storeStatuses } from "@/app/lib/global/orderTypes";
import { paginationMetaSchema, themeSchema, urlsSchema } from "@/app/lib/website/catalogSchemas";

/*
  The admin's stores as Laravel sends them (contracts/admin.md, AdminStore and
  AdminStoreDetails). adminStoreMappers.ts turns them into adminTypes.ts.
*/

const statusSchema = z.enum(storeStatuses);

/** One change of status: `from` and `to` together name it. */
const changeFields = {
  from: z.nullable(statusSchema),
  to: statusSchema,
  at: z.string(),
};

const storeFields = {
  id: z.int(),
  slug: z.string(),
  name: z.string(),
  description: z.nullable(z.string()),
  logo: z.nullable(z.object({ urls: urlsSchema })),
  initials: z.string(),
  theme: themeSchema,
  status: statusSchema,
  submitted_at: z.string(),
  owner_name: z.string(),
  sent_again: z.boolean(),
  last_change: z.nullable(z.object(changeFields)),
};

const storeSchema = z.object(storeFields);

const historyEntrySchema = z.object({
  id: z.int(),
  ...changeFields,
  reason: z.nullable(z.string()),
  actor: z.object({
    kind: z.enum(["vendor", "admin", "system"]),
    name: z.nullable(z.string()),
  }),
});

const windowPhotoSchema = z.object({
  key: z.string(),
  urls: urlsSchema,
  width: z.int(),
  height: z.int(),
  alt_text: z.nullable(z.string()),
  sort_order: z.int(),
});

const storeDetailsSchema = z.object({
  ...storeFields,
  owner: z.object({ id: z.int(), name: z.string(), email: z.string(), is_hidden: z.boolean() }),
  updated_at: z.string(),
  rejection_reason: z.nullable(z.string()),
  ever_approved: z.boolean(),
  counts: z.object({ products: z.int(), orders: z.int(), subscribers: z.int() }),
  history: z.array(historyEntrySchema),
  balance: z.object({ available_cents: z.int(), pending_cents: z.int(), paid_out_cents: z.int() }),
  window_photos: z.array(windowPhotoSchema),
});

const statusCountsSchema = z.object({
  all: z.int(),
  pending: z.int(),
  active: z.int(),
  rejected: z.int(),
  suspended: z.int(),
});

export const apiAdminStoreListSchema = z.object({
  data: z.array(storeSchema),
  meta: z.object({ ...paginationMetaSchema.shape, counts: statusCountsSchema }),
});

export const apiAdminStoreDetailsAnswerSchema = z.object({ data: storeDetailsSchema });

export type ApiAdminStore = z.infer<typeof storeSchema>;
export type ApiAdminStoreDetails = z.infer<typeof storeDetailsSchema>;
export type ApiAdminStoreHistoryEntry = z.infer<typeof historyEntrySchema>;
export type ApiAdminWindowPhoto = z.infer<typeof windowPhotoSchema>;
