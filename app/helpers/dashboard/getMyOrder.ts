import { toShopperOrder } from "@/app/helpers/global/orderViews";
import { applyReviewSample, findReviewSample } from "@/app/lib/dashboard/myOrderReviewStates";
import { mockOrders } from "@/app/lib/global/mockData/orders";
import { orderCustomers } from "@/app/lib/global/mockData/orders/customers";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

const SAMPLE_SHOPPER_ID = orderCustomers.mona.customer.id;

/* SWAP POINT: GET /shopper/orders/{number}; return null for missing or forbidden orders. */
export async function getMyOrder(orderNumber: string, scenario = "normal"): Promise<ShopperOrder | null> {
  const record = mockOrders.find(
    (order) => order.number === orderNumber && order.customer.id === SAMPLE_SHOPPER_ID,
  );
  if (!record) return null;
  const order = toShopperOrder(record);
  const sample = findReviewSample(scenario);
  return sample ? applyReviewSample(order, sample) : order;
}
