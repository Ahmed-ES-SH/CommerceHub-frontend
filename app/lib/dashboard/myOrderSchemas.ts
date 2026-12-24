import * as z from "zod/mini";
import {
  fullOrderFields,
  historyEntrySchema,
  orderHeaderFields,
  orderItemSchema,
  orderStoreFields,
} from "@/app/lib/global/orderSchemas";
import { paginationMetaSchema } from "@/app/lib/website/catalogSchemas";
import { checkoutUrlSchema } from "@/app/lib/website/checkoutUrl";

/*
  The shopper's orders as Laravel sends them (contracts/customer.md, The
  shopper's answers). myOrderMappers.ts turns them into orderTypes.ts.
*/

const storeSchema = z.object({ ...orderStoreFields, is_available: z.boolean() });

const paymentFields = {
  reserved_until: z.nullable(z.string()),
  // An address that isn't an allowed payment page means "no payment link", not an unreadable order.
  checkout_url: z.catch(z.nullable(checkoutUrlSchema), null),
};

const summarySchema = z.object({
  ...orderHeaderFields,
  ...paymentFields,
  store: storeSchema,
  grand_total_cents: z.int(),
  items: z.array(orderItemSchema),
});

const detailSchema = z.object({
  ...orderHeaderFields,
  ...fullOrderFields,
  ...paymentFields,
  store: storeSchema,
  history: z.array(historyEntrySchema),
});

const groupCountsSchema = z.object({
  all: z.int(),
  waiting: z.int(),
  on_the_way: z.int(),
  delivered: z.int(),
  closed: z.int(),
});

export const apiMyOrderListSchema = z.object({
  data: z.array(summarySchema),
  meta: z.object({
    ...paginationMetaSchema.shape,
    counts: groupCountsSchema,
    orders_count: z.int(),
    stores_count: z.int(),
  }),
});

export const apiMyOrderAnswerSchema = z.object({ data: detailSchema });

export type ApiMyOrderList = z.infer<typeof apiMyOrderListSchema>;
export type ApiMyOrderSummary = z.infer<typeof summarySchema>;
export type ApiMyOrder = z.infer<typeof detailSchema>;
