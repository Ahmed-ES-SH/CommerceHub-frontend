"use client";

import Image from "next/image";
import Link from "next/link";
import ProductIcon from "@/app/components/global/ProductIcon";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { requestStoreCategoryReveal } from "@/app/helpers/global/storeCategoryReveal";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ImageResource } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { ProductIconName } from "@/app/lib/global/productIcons";
import { routes } from "@/app/lib/global/routes";
import { storeNameStyle, type StoreFaceId } from "@/app/lib/global/storeFaces";
import { cn } from "@/app/lib/global/utils";

/** One tile: a category the store sells in, with its first product's picture. */
export type StoreCategoryTile = {
  slug: string;
  /** The category's own name; the tile shows its translation when it has one. */
  name: string;
  count: number;
  image: ImageResource | null;
  icon: ProductIconName;
};

type StoreCategoryTilesProps = {
  tiles: StoreCategoryTile[];
  locale: Locale;
  storeSlug: string;
  /** The store's own face, so the tile names match its headings. */
  face: StoreFaceId;
};

/*
  The category grid (build notes 16): each tile is the first product's photo
  in a store-tinted well with a band of the store's color, and the
  category's translated name and product count on that band, standing on a
  Night Ink plinth. Without a photo, the product's line icon stands in the
  tint. A tile is a link to the filtered address, so the back button and a
  copied link work; it tells the product grid to bring itself into view.
*/
export default function StoreCategoryTiles({ tiles, locale, storeSlug, face }: StoreCategoryTilesProps) {
  const t = useTranslation("storefront.categoriesGrid");
  const names: Record<string, string> = useTranslation("storefront.categories");
  const nameStyle = storeNameStyle(face, "fascia");
  // One or two tiles take the full width (build notes 16); three or more
  // step up from one column to two at 560px and three at 820px.
  const threeOrMore = tiles.length >= 3;
  const columns = cn(threeOrMore && "sm:grid-cols-2 md:grid-cols-3", "grid-cols-1");
  const imageSizes = threeOrMore ? "(max-width: 560px) 100vw, (max-width: 820px) 50vw, 33vw" : "100vw";

  return (
    <ul className={cn("grid gap-6 max-sm:gap-4", columns)}>
      {tiles.map((tile) => (
        <li key={tile.slug}>
          <Link
            href={routes.store(locale, storeSlug, tile.slug)}
            scroll={false}
            prefetch={false}
            onNavigate={() => requestStoreCategoryReveal(tile.slug)}
            className="flex flex-col"
          >
            <span className="flex flex-col overflow-hidden rounded-t-2xl bg-store-tint">
              <span aria-hidden="true" className="h-2.5 shrink-0 bg-store" />
              <span className="relative block h-[460px] w-full overflow-hidden max-md:h-[380px] max-sm:h-[240px]">
                {tile.image ? (
                  <Image
                    src={tile.image.url}
                    alt=""
                    fill
                    sizes={imageSizes}
                    className="object-cover"
                  />
                ) : (
                  <span className="grid h-full place-items-center">
                    <ProductIcon name={tile.icon} className="w-[46%] text-store-tx" />
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 flex items-baseline justify-between gap-3 bg-store px-6 py-4 text-store-on max-sm:px-4 max-sm:py-3">
                  <span style={nameStyle} className="min-w-0 break-words">
                    <bdi>{names[tile.slug] ?? tile.name}</bdi>
                  </span>
                  <span className="tnum shrink-0 text-[0.95rem] font-semibold">
                    {formatPlural(t.products, tile.count, locale)}
                  </span>
                </span>
              </span>
            </span>
            <span
              aria-hidden="true"
              className="h-3 w-[calc(100%+12px)] -ms-1.5 self-start rounded-sm bg-night-ink"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
