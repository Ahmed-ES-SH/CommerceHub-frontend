import ProductCard from "@/app/components/website/shared/ProductCard";
import SectionHead from "@/app/components/website/shared/SectionHead";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { ProductCard as ProductCardData } from "@/app/lib/global/catalogTypes";

type ErrorFeaturedProps = {
  /** The products the home page features this week. */
  products: ProductCardData[];
  locale: Locale;
};

/*
  "Featured this week" on the error pages: the same products and the same
  cards as the home page. It stays hidden when the products didn't load.
*/
export default function ErrorFeatured({ products, locale }: ErrorFeaturedProps) {
  const t = getTranslations(locale, "errorPages").featured;

  return (
    <section aria-labelledby="error-featured-heading">
      <SectionHead
        id="error-featured-heading"
        title={t.title}
        link={{ href: routes.stores(locale), label: t.seeEvery }}
      />
      <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} />
        ))}
      </div>
    </section>
  );
}
