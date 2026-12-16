"use client";

import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductBuyBox } from "@/app/hooks/website/useProductBuyBox";
import type { ProductPage } from "@/app/lib/global/catalogTypes";

type Props = {
  product: ProductPage;
  buyBox: ProductBuyBox;
};

export default function ProductFacts({ product, buyBox }: Props) {
  const t = useTranslation("product");
  const categories = useTranslation("storefront.categories");
  const categoryName = product.category
    ? categories[product.category.slug as keyof typeof categories] ?? product.category.name
    : null;
  const showSize = buyBox.optionChoices.length === 0 && Boolean(buyBox.variant);

  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t border-kerb-line pt-4 text-sm">
      {categoryName && (
        <>
          <dt className="text-dusk-ink">{t.facts.category}</dt>
          <dd className="font-semibold"><bdi>{categoryName}</bdi></dd>
        </>
      )}
      {showSize && buyBox.variant && (
        <>
          <dt className="text-dusk-ink">{t.facts.size}</dt>
          <dd className="font-semibold"><bdi>{buyBox.variant.title}</bdi></dd>
        </>
      )}
      {buyBox.variant && (
        <>
          <dt className="text-dusk-ink">{t.facts.code}</dt>
          <dd className="font-semibold"><bdi dir="ltr">{buyBox.variant.sku}</bdi></dd>
        </>
      )}
    </dl>
  );
}
