"use client";

import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { resolveCartLine } from "@/app/helpers/website/resolveCart";
import { useCart } from "@/app/hooks/global/useCart";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { MAX_LINE_QTY } from "@/app/lib/global/cartStore";
import { routes } from "@/app/lib/global/routes";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type BuyAgainToastKey = "allAdded" | "someAdded" | "alreadyInBag" | "noneAvailable";

function buyAgainToastKey(itemCount: number, added: number, already: number): BuyAgainToastKey {
  const unavailable = itemCount - added - already;
  if (unavailable > 0 && (added > 0 || already > 0)) return "someAdded";
  if (unavailable > 0) return "noneAvailable";
  if (added > 0) return "allAdded";
  if (already > 0) return "alreadyInBag";
  return "noneAvailable";
}

/*
  Puts the same items into the store's bag: up to what was ordered, what is
  in stock, and the line limit, adding only what the bag is missing. One
  toast says what happened, with the way to the cart when something is in it.
*/
export default function useBuyAgain() {
  const locale = useLocale();
  const t = useTranslation("myOrders");
  const { showToast } = useToast();
  const { stores, add } = useCart();

  function buyAgain(order: ShopperOrder) {
    if (order.store.status !== "active") return;
    const bag = stores.find((store) => store.storeSlug === order.store.slug);
    let added = 0;
    let already = 0;

    for (const item of order.items) {
      const details = resolveCartLine(order.store.slug, item.product_slug, item.variant_id);
      if (!details || details.available <= 0) continue;
      const target = Math.min(item.qty, details.available, MAX_LINE_QTY);
      const current = bag?.lines.find((line) => line.variantId === item.variant_id)?.qty ?? 0;
      const missing = target - current;
      if (missing > 0) {
        add(order.store.slug, item.product_slug, item.variant_id, missing);
        added += 1;
      } else {
        already += 1;
      }
    }

    const store = isolate(order.store.name);
    const key = buyAgainToastKey(order.items.length, added, already);
    const hasItems = added > 0 || already > 0;
    showToast(
      formatMessage(t.buyAgainToast[key], { store }),
      hasItems ? { label: t.goToCart, href: routes.cart(locale) } : null,
    );
  }

  return { buyAgain };
}
