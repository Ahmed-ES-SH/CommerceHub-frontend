import type { OrderHistoryReason, ShopperHistoryReason } from "@/app/lib/global/orderTypes";

/** The reason as the shopper may have it: a suspended store is only unavailable to them. */
export function shopperReason(reason: OrderHistoryReason | null): ShopperHistoryReason | null {
  return reason === "STORE_SUSPENDED" ? "STORE_UNAVAILABLE" : reason;
}
