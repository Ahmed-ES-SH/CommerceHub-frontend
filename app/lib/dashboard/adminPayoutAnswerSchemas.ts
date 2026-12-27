import * as z from "zod/mini";
import { orderStoreFields } from "@/app/lib/global/orderSchemas";
import { storeStatuses } from "@/app/lib/global/orderTypes";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The stores' balances and the payouts as Laravel sends them to the admin
  (contracts/admin.md, Vendor payouts). adminPayoutMappers.ts turns them into
  adminPayoutTypes.ts.
*/

const storeSchema = z.object(orderStoreFields);

const balanceSchema = z.object({
  store: z.object({ ...orderStoreFields, status: z.enum(storeStatuses) }),
  owner_name: z.string(),
  available_cents: z.int(),
  pending_cents: z.int(),
  paid_out_cents: z.int(),
  last_payout_at: z.nullable(z.string()),
});

const payoutSchema = z.object({
  id: z.int(),
  amount_cents: z.int(),
  reference: z.nullable(z.string()),
  note: z.nullable(z.string()),
  is_hidden: z.boolean(),
  paid_at: z.string(),
  store: storeSchema,
  paid_by: z.nullable(z.string()),
});

export const apiAdminStoreBalancesSchema = z.object({
  data: z.array(balanceSchema),
  meta: z.object({
    totals: z.object({
      ready_to_pay_out_cents: z.int(),
      payable_store_count: z.int(),
      pending_cents: z.int(),
      paid_out_cents: z.int(),
    }),
  }),
});

export const apiAdminPayoutListSchema = z.object({
  data: z.array(payoutSchema),
  meta: z.object({ ...paginationMetaSchema.shape, filter_store: z.nullable(storeSchema) }),
});

/* A recorded payout. Only its id is read: the page reads everything else again. */
export const apiRecordedPayoutAnswerSchema = z.object({ data: z.object({ id: z.int() }) });

export type ApiAdminStoreBalances = z.infer<typeof apiAdminStoreBalancesSchema>;
export type ApiAdminStoreBalance = z.infer<typeof balanceSchema>;
export type ApiAdminPayoutList = z.infer<typeof apiAdminPayoutListSchema>;
export type ApiAdminPayout = z.infer<typeof payoutSchema>;
