import Link from "next/link";
import ProductCard from "@/app/components/global/ProductCard";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { ProductCard as ProductCardData, StoreRef } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type Props = { products: ProductCardData[]; productCount: number; store: StoreRef; locale: Locale };

export default function MoreFromStore({ products, productCount, store, locale }: Props) {
  if (!products.length) return null;
  const t = getTranslations(locale, "product");
  return (
    <section aria-labelledby="more-from-store-heading" className="flex flex-col gap-6 pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-4">
        <h2 id="more-from-store-heading" className="text-headline font-bold">
          {richMessage(t.moreFrom, { store: <bdi>{store.name}</bdi> })}
        </h2>
        <Link
          href={routes.store(locale, store.slug)}
          className="inline-flex min-h-11 items-center font-semibold text-awning-cobalt hover:underline"
        >
          {formatPlural(t.seeAllProducts, productCount, locale)}
        </Link>
      </div>
      <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} locale={locale} showStoreTag={false} />
        ))}
      </div>
    </section>
  );
}
