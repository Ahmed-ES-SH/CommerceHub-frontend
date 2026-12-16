import Link from "next/link";
import AddToCartButton from "@/app/components/global/AddToCartButton";
import ProductPhoto from "@/app/components/global/ProductPhoto";
import ProductPrice from "@/app/components/global/ProductPrice";
import ProductStoreTag from "@/app/components/global/ProductStoreTag";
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
  /** False on a page of one store, where every card would repeat its name. */
  showStoreTag?: boolean;
  className?: string;
};

/** The widest well of the product grids, in CSS pixels. */
const CARD_PHOTO_SIZE = 300;

/*
  DESIGN.md, Product card: not a boxed card. A square well with a 10px band
  of the store's color over the product's photo, and the store tag (category
  icon, then the name in its own face) linking to the store. Then name, price,
  Add. The name's link stretches over the well, so the photo opens the product
  without a second tab stop. Cards in a row share one height and the last line
  sits at the bottom, so the buttons line up when a name wraps.
*/
export default function ProductCard({
  product,
  locale,
  href = routes.product(locale, product.store.slug, product.slug),
  headingLevel: Heading = "h3",
  showStoreTag = true,
  className,
}: ProductCardProps) {
  return (
    <article className={cn("@container relative flex h-full flex-col", className)} style={storeThemeStyle(product.store.theme)}>
      <div className="relative flex aspect-square shrink-0 flex-col overflow-hidden rounded-[14px] bg-store-tint">
        <span aria-hidden="true" className="h-2.5 shrink-0 bg-store" />
        <div className="relative min-h-0 flex-1">
          <ProductPhoto product={product} size={CARD_PHOTO_SIZE} />
        </div>
        {showStoreTag && <ProductStoreTag store={product.store} locale={locale} />}
      </div>
      <Heading className="mt-3.5 mb-0.5 text-[1.05rem] leading-[1.3] font-semibold">
        {href ? (
          <Link
            href={href}
            className="no-underline after:absolute after:inset-x-0 after:top-0 after:aspect-square hover:underline"
          >
            <bdi>{product.name}</bdi>
          </Link>
        ) : (
          <bdi>{product.name}</bdi>
        )}
      </Heading>
      <div className="mt-auto flex items-center justify-between gap-x-3 pt-1.5 @max-[15rem]:flex-col @max-[15rem]:items-start @max-[15rem]:gap-2">
        <ProductPrice
          priceCents={product.price_from_cents}
          compareAtCents={product.compare_at_from_cents}
          locale={locale}
        />
        <AddToCartButton product={product} className="shrink-0 @min-[15rem]:self-end" />
      </div>
    </article>
  );
}
