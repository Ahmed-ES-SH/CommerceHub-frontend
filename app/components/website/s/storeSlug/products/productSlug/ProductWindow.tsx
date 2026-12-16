"use client";

import ProductGallery from "@/app/components/website/s/storeSlug/products/productSlug/ProductGallery";
import ProductHeading from "@/app/components/website/s/storeSlug/products/productSlug/ProductHeading";
import ProductBuyPanel from "@/app/components/website/s/storeSlug/products/productSlug/ProductBuyPanel";
import { useProductBuyBox } from "@/app/hooks/website/useProductBuyBox";
import { cn } from "@/app/lib/global/utils";
import type { ProductPage } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

export default function ProductWindow({ product, locale }: { product: ProductPage; locale: Locale }) {
  const buyBox = useProductBuyBox(product);
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-y-3 border-s-12 border-e-12 border-store bg-store-tint p-5 sm:p-6",
        "lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-6 lg:gap-y-0 max-sm:border-s-8 max-sm:border-e-8",
      )}
    >
      <ProductHeading product={product} locale={locale} variant={buyBox.variant} />
      <ProductGallery product={product} locale={locale} />
      <ProductBuyPanel product={product} locale={locale} buyBox={buyBox} />
    </div>
  );
}
