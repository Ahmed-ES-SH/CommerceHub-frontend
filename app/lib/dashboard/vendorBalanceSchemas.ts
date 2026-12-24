import * as z from "zod/mini";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The store's money as Laravel sends it (contracts/vendor.md, Balance and
  payouts). vendorBalanceMappers.ts turns it into vendorTypes.ts. Fields no
  page shows (`next_available_at`, `payout_id`) are not read.
*/

export const apiLedgerTypes = ["sale_credit", "refund_debit", "payout_debit"] as const;
export type ApiLedgerType = (typeof apiLedgerTypes)[number];

const balanceSchema = z.object({
  available_cents: z.int(),
  pending_cents: z.int(),
  totals: z.object({
    customers_paid_cents: z.int(),
    orders_count: z.int(),
    platform_fee_cents: z.int(),
    paid_out_cents: z.int(),
    payouts_count: z.int(),
    balance_cents: z.int(),
  }),
  release_days: z.array(z.object({ date: z.string(), amount_cents: z.int() })),
  later_cents: z.int(),
  owed_refunds: z.array(
    z.object({ id: z.int(), order_number: z.string(), amount_cents: z.int(), created_at: z.string() }),
  ),
});

const ledgerEntrySchema = z.object({
  id: z.int(),
  type: z.enum(apiLedgerTypes),
  amount_cents: z.int(),
  order: z.nullable(z.object({ number: z.string() })),
  available_at: z.string(),
  created_at: z.string(),
  order_total_cents: z.nullable(z.int()),
  platform_fee_cents: z.nullable(z.int()),
  reference: z.nullable(z.string()),
  note: z.nullable(z.string()),
  on_hold: z.boolean(),
  taken_from: z.nullable(z.enum(["pending", "available"])),
});

const payoutSchema = z.object({
  id: z.int(),
  amount_cents: z.int(),
  reference: z.nullable(z.string()),
  note: z.nullable(z.string()),
  paid_at: z.string(),
});

export const apiVendorBalanceAnswerSchema = z.object({ data: balanceSchema });

export const apiVendorLedgerSchema = z.object({
  data: z.array(ledgerEntrySchema),
  meta: z.object({
    ...paginationMetaSchema.shape,
    counts: z.object({ sale_credit: z.int(), refund_debit: z.int(), payout_debit: z.int() }),
  }),
});

export const apiVendorPayoutsSchema = z.object({ data: z.array(payoutSchema) });

export type ApiVendorBalance = z.infer<typeof balanceSchema>;
export type ApiVendorLedger = z.infer<typeof apiVendorLedgerSchema>;
export type ApiVendorLedgerEntry = z.infer<typeof ledgerEntrySchema>;
export type ApiVendorPayout = z.infer<typeof payoutSchema>;
