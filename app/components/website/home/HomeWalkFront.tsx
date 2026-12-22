import type { CSSProperties } from "react";
import PillLink from "@/app/components/global/PillLink";
import ProductIcon from "@/app/components/global/ProductIcon";
import StoreName from "@/app/components/global/StoreName";
import StorePhoto from "@/app/components/global/StorePhoto";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { isolate } from "@/app/helpers/global/isolate";
import { storeNameSizes } from "@/app/helpers/global/storeNameSizes";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { categoryName } from "@/app/helpers/website/categoryName";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { storeCategoryIcon } from "@/app/lib/global/storeCategoryIcons";

/** Fronts after this one roll their shutters up together. */
const LAST_STAGGERED_FRONT = 5;

type HomeWalkFrontProps = { locale: Locale; store: StoreCard; index: number };

/*
  One front of the store walk (DESIGN.md, Store Walk): a fascia in the
  store's `c` with its name in its own face, then glass in `tint` behind a
  10px frame. The glass holds the store photo in the plinths' white frame,
  its description, its category and exact product count, and a line "Visit".
  Its shutter rolls up as the street scrolls into view.
*/
export default function HomeWalkFront({ locale, store, index }: HomeWalkFrontProps) {
  const t = getTranslations(locale, "common").store;
  const href = routes.store(locale, store.slug);
  const icon = storeCategoryIcon(store.category.slug);
  const style = {
    ...storeThemeStyle(store.theme),
    "--i": Math.min(index, LAST_STAGGERED_FRONT),
  } as CSSProperties;

  return (
    <li data-walk-index={index} style={style} className="flex w-80 flex-none snap-start flex-col max-lg:w-72 max-md:w-[min(76vw,300px)]">
      <div className="flex min-h-[76px] items-center rounded-t-lg bg-store px-4 py-3">
        <StoreName
          store={store}
          role="directory"
          href={href}
          style={storeNameSizes(store.theme.face, "directory", "directoryCompact")}
          className="min-w-0 text-(length:--name-lg) leading-[1.05] wrap-anywhere text-store-on no-underline decoration-2 underline-offset-4 hover:underline max-sm:text-(length:--name-sm)"
        />
      </div>
      <div className="relative flex flex-1 flex-col border-x-[10px] border-store bg-store-tint px-3.5 pt-6 pb-4">
        <span aria-hidden="true" className="walk-shutter shutter-slats absolute inset-x-0 top-0 z-2 h-2.5 overflow-hidden">
          <span className="absolute inset-x-0 bottom-0 h-[7px] bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]" />
        </span>
        <span className="relative block border-[3px] border-b-0 border-canvas-white">
          <StorePhoto store={store} size={300} className="aspect-[16/10] w-full" />
          <span aria-hidden="true" className="glass-reflection pointer-events-none absolute inset-0" />
        </span>
        <p className="mt-3.5 line-clamp-2 leading-snug text-night-ink">
          <bdi>{store.description}</bdi>
        </p>
        <p className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[0.88rem]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-store-tx">
            {icon && <ProductIcon name={icon} stroke={6.5} className="size-5" />}
            {categoryName(locale, store.category)}
          </span>
          <span className="tnum text-dusk-ink">{formatPlural(t.products, store.product_count, locale)}</span>
        </p>
        <div className="mt-auto pt-4">
          <PillLink href={href} aria-label={formatMessage(t.visitLabel, { store: isolate(store.name) })}>
            {t.visit}
          </PillLink>
        </div>
      </div>
    </li>
  );
}
