import "server-only";
import type * as z from "zod/mini";
import { readPrivateApi } from "@/app/helpers/dashboard/readPrivateApi";
import type { OrderLoad } from "@/app/lib/dashboard/orderListTypes";
import { ORDER_NUMBER_PATTERN } from "@/app/lib/website/orderNumber";

type OrdersPath = "/api/orders" | "/api/admin/orders" | "/api/vendor/orders";

/**
 * One order by its number, as the signed-in person. `order` is null for a
 * number that can name no order, and for one that is not this viewer's.
 */
export async function readOrder<Answer, Order>(
  path: OrdersPath,
  orderNumber: string,
  schema: z.ZodMiniType<{ data: Answer }>,
  toOrder: (record: Answer) => Order,
): Promise<OrderLoad<Order>> {
  if (!ORDER_NUMBER_PATTERN.test(orderNumber)) return { ok: true, order: null };

  const answer = await readPrivateApi(`${path}/${orderNumber}`, schema);
  if (answer.kind === "ok") return { ok: true, order: toOrder(answer.data.data) };
  return answer.kind === "refused" && answer.status === 404
    ? { ok: true, order: null }
    : { ok: false };
}
