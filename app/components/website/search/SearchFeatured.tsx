import ProductCard from "@/app/components/global/ProductCard";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { ProductCard as ProductCardData } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type SearchFeaturedProps = {
  locale: Locale;
  products: ProductCardData[];
};

/** At most one row of featured products under a search state. */
const FEATURED_COUNT = 4;

// A short row of featured products so a search with nothing to show still offers something to browse.
export default function SearchFeatured({ locale, products }: SearchFeaturedProps) {
  const t = getTranslations(locale, "search");
  const shown = products.slice(0, FEATURED_COUNT);
  if (!shown.length) return null;

  return (
    <div className="mt-8">
      <h2 className="text-tool-title">{t.featuredTitle}</h2>
      <div className="mt-5 grid grid-cols-4 gap-x-[22px] gap-y-7 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
        {shown.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} />
        ))}
      </div>
    </div>
  );
}
