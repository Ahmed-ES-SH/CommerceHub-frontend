"use client";

import { useEffect } from "react";
import PillButton from "@/app/components/global/PillButton";
import ProductCard from "@/app/components/global/ProductCard";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { localizedCategoryName } from "@/app/helpers/global/localizedCategoryName";
import {
  clearStoreCategoryReveal,
  revealStoreProductGrid,
  subscribeStoreCategoryReveal,
  takeStoreCategoryReveal,
} from "@/app/helpers/global/storeCategoryReveal";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useStoreCategory } from "@/app/hooks/global/useStoreCategory";
import { routes } from "@/app/lib/global/routes";
import type { StoreGridProps } from "@/app/lib/global/storeSections/storePageData";

type StoreProductGridProps = StoreGridProps & {
  /** The category the page's address asks for; null shows everything. */
  activeCategory: string | null;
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
  const joiner = useTranslation("common.listJoiner");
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
  const categoryFilters = [
    { slug: null, label: t.grid.all, count: products.length },
    ...categories.map((category) => ({
      slug: category.slug,
      label: localizedCategoryName(locale, category),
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
              <span className="sr-only">
                {joiner}
                {formatPlural(t.categoriesGrid.products, filter.count, locale)}
              </span>
              <span aria-hidden="true" className="tnum ms-2 font-semibold opacity-70">
                {formatNumber(filter.count, locale)}
              </span>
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
            showStoreTag={false}
          />
        ))}
      </div>
    </>
  );
}
