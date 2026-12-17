"use client";

import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

type CountableItem = { product_id: string; qty: number };

type OrderCountProps = {
  items: readonly CountableItem[];
  className?: string;
};

/*
  The order's size said plainly: how many different products it holds, and
  when those carry more than one of something, how many items in all.
*/
export default function OrderCount({ items, className }: OrderCountProps) {
  const t = useTranslation("myOrders");
  const cart = useTranslation("common.cart");
  const locale = useLocale();
  const productCount = new Set(items.map((item) => item.product_id)).size;
  const itemCount = items.reduce((sum, item) => sum + item.qty, 0);
  const products = formatPlural(t.counts.products, productCount, locale);

  return (
    <span className={cn("tnum", className)}>
      {productCount === itemCount
        ? products
        : `${products} · ${formatPlural(cart.items, itemCount, locale)}`}
    </span>
  );
}
