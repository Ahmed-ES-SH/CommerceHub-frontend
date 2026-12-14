import Link from "next/link";
import AddToCartButton from "@/app/components/website/shared/AddToCartButton";
import ProductIcon from "@/app/components/global/ProductIcon";
import ProductPrice from "@/app/components/website/shared/ProductPrice";
import StoreName from "@/app/components/global/StoreName";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";
import type { ProductCard as ProductCardData } from "@/app/lib/global/catalogTypes";

type ProductCardProps = {
  product: ProductCardData;
  locale: Locale;
  /** Links the product name, e.g. to the product page. */
  href?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
};

/*
  DESIGN.md, Product card: not a boxed card. A square well in the store's
  tint with a 10px band of its color, the product's line icon in `tx`, and
  the store tag (its own face) linking to the store. Then name, price, Add.
*/
export default function ProductCard({
  product,
  locale,
  href = routes.product(locale, product.store.slug, product.slug),
  headingLevel: Heading = "h3",
  className,
}: ProductCardProps) {
  return (
    <article className={className} style={storeThemeStyle(product.store.theme)}>
      <div className="relative grid aspect-square place-items-center rounded-[14px] border-t-[10px] border-store bg-store-tint">
        <ProductIcon name={product.icon} className="w-[46%] text-store-tx" />
        <StoreName
          store={product.store}
          role="productTag"
          href={routes.store(locale, product.store.slug)}
          className="absolute start-3 bottom-3 rounded-md bg-store px-2.5 py-1 text-store-on no-underline hover:underline"
          style={{ lineHeight: 1.2 }}
        />
      </div>
      <Heading className="mt-3.5 mb-0.5 text-[1.05rem] leading-[1.3] font-semibold">
        {href ? (
          <Link href={href} className="no-underline hover:underline">
            <bdi>{product.name}</bdi>
          </Link>
        ) : (
          <bdi>{product.name}</bdi>
        )}
      </Heading>
      <div className={cn("mt-1.5 flex items-center justify-between gap-x-3 gap-y-2", "max-sm:flex-col max-sm:items-start max-sm:gap-2")}>
        <ProductPrice
          priceCents={product.price_from_cents}
          compareAtCents={product.compare_at_from_cents}
          locale={locale}
        />
        <AddToCartButton product={product} className="shrink-0" />
      </div>
    </article>
  );
}
