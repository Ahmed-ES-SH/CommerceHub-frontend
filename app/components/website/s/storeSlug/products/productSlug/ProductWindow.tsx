import ProductGallery from "@/app/components/website/s/storeSlug/products/productSlug/ProductGallery";
import ProductBuyPanel from "@/app/components/website/s/storeSlug/products/productSlug/ProductBuyPanel";
import { cn } from "@/app/lib/global/utils";
import type { ProductPage } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

export default function ProductWindow({ product, locale }: { product: ProductPage; locale: Locale }) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 items-stretch gap-6 border-s-12 border-e-12 border-store bg-store-tint p-5 sm:p-6",
        "lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] max-sm:border-s-8 max-sm:border-e-8 max-sm:p-3",
      )}
    >
      <ProductGallery product={product} locale={locale} />
      <ProductBuyPanel product={product} locale={locale} />
    </div>
  );
}
