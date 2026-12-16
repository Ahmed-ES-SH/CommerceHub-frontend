"use client";

import { useState } from "react";
import CartProducts from "@/app/components/website/cart/CartProducts";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type Props = {
  featured: ProductCard[];
  bagStoreSlugs: string[];
  locale: Locale;
};

export default function CartMoreProducts({ featured, bagStoreSlugs, locale }: Props) {
  const t = useTranslation("cart");
  const [products] = useState(() => {
    const bagStores = new Set(bagStoreSlugs);
    return featured.filter((product) => !bagStores.has(product.store.slug));
  });
  return <CartProducts title={t.moreTitle} products={products} locale={locale} />;
}
