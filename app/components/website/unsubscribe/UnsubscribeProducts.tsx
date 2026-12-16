import Link from "next/link";
import ProductCard from "@/app/components/global/ProductCard";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductCard as ProductCardData, StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { UNSUBSCRIBE_SHELF_SIZE } from "@/app/lib/website/unsubscribe";

type UnsubscribeProductsProps = {
  products: ProductCardData[];
  store: StoreCard;
  locale: Locale;
};

export default function UnsubscribeProducts({ products, store, locale }: UnsubscribeProductsProps) {
  const t = useTranslation("unsubscribe.shelf");
  if (products.length < UNSUBSCRIBE_SHELF_SIZE) return null;

  return (
    <section aria-labelledby="unsubscribe-shelf" className="flex flex-col gap-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0">
        <h2 id="unsubscribe-shelf" className="text-xl font-bold text-night-ink">
          {richMessage(t.title, { store: <bdi>{store.name}</bdi> })}
        </h2>
        <Link
          href={routes.store(locale, store.slug)}
          className="inline-flex min-h-11 items-center font-semibold text-awning-cobalt hover:underline"
        >
          {formatPlural(t.seeAll, store.product_count, locale)}
        </Link>
      </div>
      <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} showStoreTag={false} />
        ))}
      </div>
    </section>
  );
}
