import * as z from "zod/mini";
import {
  firstItemSchema,
  fullOrderFields,
  historyEntrySchema,
  orderHeaderFields,
  orderStoreFields,
} from "@/app/lib/global/orderSchemas";
import { orderAlertTypes, paymentStatuses, storeStatuses } from "@/app/lib/global/orderTypes";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The admin's orders and their alerts as Laravel sends them (contracts/admin.md,
  Orders and Alerts). adminOrderMappers.ts turns them into the types of the
  pages. Stripe's names (`type` of an event, the reason of a failed refund) are
  any text, so a new one never fails a page.
*/

export const adminOrderStoreSchema = z.object({ ...orderStoreFields, initials: z.string() });

const summarySchema = z.object({
  ...orderHeaderFields,
  paid_at: z.nullable(z.string()),
  store: adminOrderStoreSchema,
  customer_name: z.string(),
  grand_total_cents: z.int(),
  item_count: z.int(),
  first_item: firstItemSchema,
});

const failedRefundSchema = z.object({
  order_number: z.string(),
  payment_status: z.enum(paymentStatuses),
  customer_name: z.string(),
  amount_cents: z.nullable(z.int()),
  alerted_at: z.string(),
  store: adminOrderStoreSchema,
  first_item: firstItemSchema,
});

export const alertSchema = z.object({
  id: z.int(),
  type: z.enum(orderAlertTypes),
  order: z.nullable(z.object({ number: z.string() })),
  store: z.nullable(z.object({ id: z.int(), name: z.string() })),
  created_at: z.string(),
  resolved_at: z.nullable(z.string()),
  resolved_by: z.nullable(z.string()),
  resolution_note: z.nullable(z.string()),
});

const paymentEventSchema = z.object({
  type: z.string(),
  amount_cents: z.nullable(z.int()),
  occurred_at: z.string(),
});

const adminHistoryEntrySchema = z.intersection(
  historyEntrySchema,
  z.object({ actor_name: z.nullable(z.string()), payment_event: z.nullable(paymentEventSchema) }),
);

const detailSchema = z.object({
  ...orderHeaderFields,
  ...fullOrderFields,
  history: z.array(adminHistoryEntrySchema),
  store: z.object({ ...adminOrderStoreSchema.shape, status: z.enum(storeStatuses), owner_name: z.string() }),
  customer: z.object({ id: z.int(), name: z.string(), email: z.string(), is_hidden: z.boolean() }),
  expired_at: z.nullable(z.string()),
  cancelled_at: z.nullable(z.string()),
  platform_fee_cents: z.int(),
  fee_base_cents: z.int(),
  vendor_share_cents: z.int(),
  available_at: z.nullable(z.string()),
  reversed_share_cents: z.nullable(z.int()),
  reversed_at: z.nullable(z.string()),
  restocked_at: z.nullable(z.string()),
  paid_amount_cents: z.nullable(z.int()),
  refund_failure_reason: z.nullable(z.string()),
  alerts: z.array(alertSchema),
});

export const apiAdminOrderListSchema = z.object({
  data: z.array(summarySchema),
  meta: z.object({
    ...paginationMetaSchema.shape,
    all_count: z.int(),
    filter_stores: z.array(z.object({ slug: z.string(), name: z.string() })),
    oldest_failed_refund: z.nullable(failedRefundSchema),
    open_refund_failed_count: z.int(),
  }),
});

export const apiAdminOrderAnswerSchema = z.object({ data: detailSchema });

export const apiAlertAnswerSchema = z.object({ data: alertSchema });

export type ApiAdminOrderList = z.infer<typeof apiAdminOrderListSchema>;
export type ApiAdminOrderSummary = z.infer<typeof summarySchema>;
export type ApiAdminOrder = z.infer<typeof detailSchema>;
export type ApiAlert = z.infer<typeof alertSchema>;
export type ApiAdminOrderStore = z.infer<typeof adminOrderStoreSchema>;
