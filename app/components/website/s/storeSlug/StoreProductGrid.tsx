"use client";

import { useState } from "react";
import type { StoreCategory } from "@/app/components/website/s/storeSlug/StoreProductGridSection";
import PillButton from "@/app/components/global/PillButton";
import ProductCard from "@/app/components/website/shared/ProductCard";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";
import type { ProductCard as ProductCardData } from "@/app/lib/website/types";

type StoreProductGridProps = {
  products: ProductCardData[];
  /** Empty when there is nothing to filter by. */
  categories: StoreCategory[];
  locale: Locale;
};

/*
  The product grid (DESIGN.md, Layout: 4 columns, 3 at 1080px, 2 at
  820px) under a row of category pills. The pills are toggle buttons; the
  pressed one fills Night Ink. A polite live line says how many products
  show. Filtering swaps the cards in place, with no transition.
*/
export default function StoreProductGrid({ products, categories, locale }: StoreProductGridProps) {
  const t = useTranslation("storefront");
  const [active, setActive] = useState<string | null>(null);

  const current = categories.find((category) => category.slug === active);
  const shown = current ? products.filter((product) => current.productIds.includes(product.id)) : products;
  const names: Record<string, string> = t.categories;
  const filters = [
    { slug: null, label: t.grid.all, count: products.length },
    ...categories.map((category) => ({
      slug: category.slug,
      label: names[category.slug] ?? category.name,
      count: category.productIds.length,
    })),
  ];

  return (
    <>
      {categories.length > 0 && (
        <div role="group" aria-label={t.grid.filterLabel} className="mb-4 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <PillButton
              key={filter.slug ?? "all"}
              variant="lineSmall"
              aria-pressed={active === filter.slug}
              onClick={() => setActive(filter.slug)}
              className="aria-pressed:bg-night-ink aria-pressed:text-canvas-white"
            >
              {filter.label}
              <span className="tnum ms-2 font-semibold opacity-70">{formatNumber(filter.count, locale)}</span>
            </PillButton>
          ))}
        </div>
      )}
      <p aria-live="polite" className="tnum mb-7 text-[0.92rem] text-dusk-ink">
        {formatPlural(t.grid.showing, shown.length, locale)}
      </p>
      <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
        {shown.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            locale={locale}
            href={routes.product(locale, product.store.slug, product.slug)}
          />
        ))}
      </div>
    </>
  );
}
