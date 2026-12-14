"use client";

import { useEffect } from "react";
import PillButton from "@/app/components/global/PillButton";
import ProductCard from "@/app/components/website/shared/ProductCard";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { StoreCategory } from "@/app/helpers/website/getStoreCategories";
import {
  clearStoreCategoryReveal,
  revealStoreProductGrid,
  subscribeStoreCategoryReveal,
  takeStoreCategoryReveal,
} from "@/app/helpers/website/storeCategoryReveal";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useStoreCategory } from "@/app/hooks/website/useStoreCategory";
import type { ProductCard as ProductCardData, StoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type StoreProductGridProps = {
  products: ProductCardData[];
  /** Every category with products, so `?category=` can filter even without pills. */
  categories: StoreCategory[];
  locale: Locale;
  store: StoreRef;
  /** The category the page's address asks for; null shows everything. */
  activeCategory: string | null;
  /** The vendor's switch, off when the store sells in one category. */
  showFilter: boolean;
};

/*
  The product grid (DESIGN.md, Layout: 4 columns, 3 at 1080px, 2 at
  820px) under a row of category pills. The pills write `?category=`; the
  page reads it back and passes the active category here, so filtering
  swaps the cards with no transition state. A polite live line says how
  many products show. A pressed category tile leaves a mark that brings the
  grid into view once its filter has rendered.
*/
export default function StoreProductGrid({
  products,
  categories,
  locale,
  store,
  activeCategory,
  showFilter,
}: StoreProductGridProps) {
  const t = useTranslation("storefront");
  const select = useStoreCategory(locale, store.slug);

  useEffect(() => {
    const takeRequested = () => {
      if (takeStoreCategoryReveal(activeCategory)) revealStoreProductGrid();
    };
    takeRequested();
    return subscribeStoreCategoryReveal(takeRequested);
  }, [activeCategory]);

  const selectedCategory = categories.find((category) => category.slug === activeCategory) ?? null;
  const visibleProducts = selectedCategory
    ? products.filter((product) => selectedCategory.productIds.includes(product.id))
    : products;
  const categoryNames: Record<string, string> = t.categories;
  const categoryFilters = [
    { slug: null, label: t.grid.all, count: products.length },
    ...categories.map((category) => ({
      slug: category.slug,
      label: categoryNames[category.slug] ?? category.name,
      count: category.count,
    })),
  ];

  return (
    <>
      {showFilter && (
        <div role="group" aria-label={t.grid.filterLabel} className="mb-4 flex flex-wrap gap-2">
          {categoryFilters.map((filter) => (
            <PillButton
              key={filter.slug ?? "all"}
              variant="lineSmall"
              aria-pressed={activeCategory === filter.slug}
              onClick={() => {
                clearStoreCategoryReveal();
                select(filter.slug);
              }}
              className="aria-pressed:bg-night-ink aria-pressed:text-canvas-white"
            >
              {filter.label}
              <span className="tnum ms-2 font-semibold opacity-70">{formatNumber(filter.count, locale)}</span>
            </PillButton>
          ))}
        </div>
      )}
      <p aria-live="polite" className="tnum mb-7 text-[0.92rem] text-dusk-ink">
        {formatPlural(t.grid.showing, visibleProducts.length, locale)}
      </p>
      <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
        {visibleProducts.map((product) => (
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
