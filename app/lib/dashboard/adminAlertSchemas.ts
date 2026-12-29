import * as z from "zod/mini";
import { adminOrderStoreSchema, alertSchema } from "@/app/lib/dashboard/adminOrderSchemas";
import { orderAlertTypes, paymentStatuses } from "@/app/lib/global/orderTypes";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";

/*
  The admin's alert list and count as Laravel sends them (contracts/admin.md,
  Alert list). adminAlertMappers.ts turns the list into adminTypes.ts.
*/

const alertRowSchema = z.object({
  ...alertSchema.shape,
  store: z.nullable(adminOrderStoreSchema),
  customer_name: z.nullable(z.string()),
  amount_cents: z.nullable(z.int()),
  order_total_cents: z.nullable(z.int()),
  late_by_minutes: z.nullable(z.int()),
  payment_status: z.nullable(z.enum(paymentStatuses)),
  is_refund_stopped: z.boolean(),
  is_note_hidden: z.boolean(),
});

export const apiAdminAlertListSchema = z.object({
  data: z.array(alertRowSchema),
  meta: z.object({
    ...paginationMetaSchema.shape,
    counts: z.object({ open: z.int(), resolved: z.int() }),
    type_counts: z.record(z.enum(orderAlertTypes), z.int()),
    filter_stores: z.array(z.object({ slug: z.string(), name: z.string() })),
    most_urgent: z.nullable(alertRowSchema),
  }),
});

export const apiAdminAlertCountSchema = z.object({ data: z.object({ open: z.int() }) });

export type ApiAdminAlertRow = z.infer<typeof alertRowSchema>;
export type ApiAdminAlertList = z.infer<typeof apiAdminAlertListSchema>;
