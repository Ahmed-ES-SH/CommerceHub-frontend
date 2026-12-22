import type { CartStore } from "@/app/lib/global/cartTypes";

/** A bag with a sold out item can't be checked out until the shopper removes it. */
export function hasSoldOutItem({ items }: CartStore): boolean {
  return items.some((item) => item.available <= 0);
}
