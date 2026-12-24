import * as z from "zod/mini";
import {
  firstItemSchema,
  fullOrderFields,
  historyEntrySchema,
  orderHeaderFields,
} from "@/app/lib/global/orderSchemas";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The seller's orders as Laravel sends them (contracts/vendor.md, Orders).
  vendorOrderMappers.ts turns them into the types of the pages.
*/

const summarySchema = z.object({
  ...orderHeaderFields,
  customer_name: z.string(),
  ship_city: z.string(),
  grand_total_cents: z.int(),
  item_count: z.int(),
  first_item: firstItemSchema,
});

const detailSchema = z.object({
  ...orderHeaderFields,
  ...fullOrderFields,
  history: z.array(historyEntrySchema),
  customer_name: z.string(),
  platform_fee_cents: z.int(),
  fee_base_cents: z.int(),
  vendor_share_cents: z.int(),
  available_at: z.nullable(z.string()),
  reversed_share_cents: z.nullable(z.int()),
  reversed_at: z.nullable(z.string()),
  restocked_at: z.nullable(z.string()),
  newer_number: z.nullable(z.string()),
  older_number: z.nullable(z.string()),
});

export const apiVendorOrderListSchema = z.object({
  data: z.array(summarySchema),
  meta: z.object({
    ...paginationMetaSchema.shape,
    counts: z.object({
      all: z.int(),
      pending_payment: z.int(),
      confirmed: z.int(),
      expired: z.int(),
      cancelled: z.int(),
    }),
    confirmed_by_delivery: z.object({
      unfulfilled: z.int(),
      processing: z.int(),
      shipped: z.int(),
      delivered: z.int(),
    }),
    next_to_prepare: z.nullable(summarySchema),
  }),
});

export const apiVendorOrderAnswerSchema = z.object({ data: detailSchema });

export type ApiVendorOrderList = z.infer<typeof apiVendorOrderListSchema>;
export type ApiVendorOrderSummary = z.infer<typeof summarySchema>;
export type ApiVendorOrder = z.infer<typeof detailSchema>;
