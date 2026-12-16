import ProductPrice from "@/app/components/global/ProductPrice";
import type { ProductPage, ProductVariant } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { storeFaces } from "@/app/lib/global/storeFaces";

type Props = {
  product: ProductPage;
  locale: Locale;
  variant: ProductVariant | undefined;
};

export default function ProductHeading({ product, locale, variant }: Props) {
  const storeFace = storeFaces[product.store.theme.face];
  return (
    <section className="flex min-w-0 flex-col gap-3 rounded-2xl bg-canvas-white p-5 sm:p-6 lg:col-start-2 lg:row-start-1 lg:rounded-t-2xl lg:rounded-b-none lg:pb-0">
      <h1
        className="text-headline font-bold text-store-tx"
        style={{ fontFamily: storeFace.family, fontWeight: storeFace.weight }}
      >
        <bdi>{product.name}</bdi>
      </h1>
      {variant && (
        <ProductPrice
          priceCents={variant.price_cents}
          compareAtCents={variant.compare_at_price_cents}
          locale={locale}
          size="page"
        />
      )}
    </section>
  );
}
