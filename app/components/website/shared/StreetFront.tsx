"use client";

import ProductIcon from "@/app/components/website/shared/ProductIcon";
import StoreName from "@/app/components/website/shared/StoreName";
import StreetShutter from "@/app/components/website/shared/StreetShutter";
import StreetWindow from "@/app/components/website/shared/StreetWindow";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { storeNameSizes } from "@/app/helpers/website/storeNameSizes";
import { storeThemeStyle } from "@/app/helpers/website/storeThemeStyle";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { OpenFront } from "@/app/hooks/website/useStreetFronts";
import { storeNameStyle } from "@/app/lib/global/storeFaces";
import { cn } from "@/app/lib/global/utils";
import type { ProductCard, StoreCard } from "@/app/lib/website/types";

type StreetFrontProps = {
  store: StoreCard;
  open: boolean;
  /** The settled search term, or "" when nothing is searched. */
  term: string;
  /** This store's matches for `term`. */
  hits: ProductCard[];
  /** True when any store on the street matches `term`. */
  anyHits: boolean;
  /** True once the shopper opened a front by hand during this search. */
  picked: boolean;
  /** Bumps each time a window opens, to pass its shutter down and up. */
  passKey: number;
  /** The store's window: its goods on closed glass, its plinths when open. */
  display: ProductCard[];
  /** Entrance delay for this front's shutter, or null once the street is open. */
  entranceDelay: number | null;
  onOpen: OpenFront;
};

/*
  One shopfront (DESIGN.md, The Street). Closed: a plain fascia over glass
  with the name running down it and two goods; the whole front is a button.
  Open: the fascia carries the name and count, the glass is the shop window.
  Below 820px closed fronts become 66px strips.
*/
export default function StreetFront({
  store,
  open,
  term,
  hits,
  anyHits,
  picked,
  passKey,
  display,
  entranceDelay,
  onOpen,
}: StreetFrontProps) {
  const locale = useLocale();
  const t = useTranslation("street");
  const common = useTranslation("common");

  const shut = Boolean(term) && !hits.length && (!open || (!anyHits && !picked));
  const quoted = formatMessage(common.search.quote, { term });
  const goods = display.slice(0, 2);
  const windowId = `window-${store.slug}`;

  return (
    <li
      data-state={open ? "open" : "closed"}
      style={storeThemeStyle(store.theme)}
      className={cn(
        "group/front relative flex min-w-0 shrink grow basis-0 flex-col transition-[flex-grow] duration-650 ease-street data-[state=open]:grow-[7.8]",
        "max-md:flex-none max-md:transition-none max-md:data-[state=closed]:h-[66px] max-md:data-[state=closed]:flex-row",
      )}
    >
      <div
        className={cn(
          "flex h-14 flex-none items-center gap-3.5 overflow-hidden rounded-t-lg bg-store px-[18px] whitespace-nowrap text-store-on",
          "max-md:group-data-[state=open]/front:h-[54px] max-md:group-data-[state=closed]/front:h-auto max-md:group-data-[state=closed]/front:w-3.5 max-md:group-data-[state=closed]/front:rounded-se-none max-md:group-data-[state=closed]/front:rounded-es-lg max-md:group-data-[state=closed]/front:p-0",
        )}
      >
        {open && (
          <>
            <StoreName id={`fascia-${store.slug}`} tabIndex={-1} store={store} role="fascia" className="outline-0" />
            <span className="tnum ms-auto text-[0.86rem] opacity-85">
              {formatPlural(common.store.products, store.product_count, locale)}
            </span>
          </>
        )}
      </div>

      <div
        className={cn(
          "relative flex-1 overflow-hidden border-x-8 border-store bg-store-tint",
          "group-data-[state=open]/front:border-x-12 max-md:group-data-[state=open]/front:border-x-8",
          "group-data-[state=closed]/front:group-hover/front:bg-[color-mix(in_oklab,var(--store-tint)_80%,white)]",
          "max-md:group-data-[state=closed]/front:rounded-e-lg max-md:group-data-[state=closed]/front:border-0",
        )}
      >
        <span
          aria-hidden="true"
          style={{ ...storeNameStyle(store.theme.face, "verticalName"), ...storeNameSizes(store.theme.face, "verticalName", "phoneStrip") }}
          className={cn(
            "writing-vertical absolute start-0 end-0 top-5 mx-auto w-fit [direction:ltr] max-md:[direction:inherit] text-(length:--name-lg) whitespace-nowrap text-store-tx transition-opacity delay-250 duration-300",
            "group-data-[state=open]/front:invisible group-data-[state=open]/front:opacity-0 group-data-[state=open]/front:transition-none",
            "max-md:end-auto max-md:start-4 max-md:top-1/2 max-md:mx-0 max-md:-translate-y-1/2 max-md:text-(length:--name-sm) max-md:[writing-mode:horizontal-tb]",
          )}
        >
          {/* Vertical names run top to bottom in both languages; the strip follows the page. */}
          <bdi>{store.name}</bdi>
        </span>

        <div
          aria-hidden="true"
          className={cn(
            "absolute start-0 end-0 bottom-3.5 grid justify-items-center gap-1 transition-opacity delay-250 duration-300",
            "group-data-[state=open]/front:invisible group-data-[state=open]/front:opacity-0 group-data-[state=open]/front:transition-none",
            "max-md:start-auto max-md:end-3.5 max-md:top-0 max-md:bottom-0 max-md:flex max-md:items-center",
          )}
        >
          {goods.map((product) => {
            const hit = hits.some((match) => match.id === product.id);
            return (
              <ProductIcon
                key={product.id}
                name={product.icon}
                stroke={5}
                className={cn(
                  "size-[42px] text-store-tx transition-[opacity,scale] duration-300 ease-spring max-md:size-[34px]",
                  term && (hit ? "scale-112 opacity-100" : "opacity-25"),
                )}
              />
            );
          })}
        </div>

        <div
          id={windowId}
          role="region"
          aria-labelledby={`fascia-${store.slug}`}
          hidden={!open}
          className={cn(
            "absolute inset-0 z-1 flex min-w-[540px] flex-col px-[26px] pt-[22px] max-lg:min-w-[500px]",
            "max-md:static max-md:min-w-0 max-md:gap-[18px] max-md:px-4 max-md:pt-[18px]",
          )}
        >
          {open && <StreetWindow store={store} term={term} hits={hits} display={display} />}
        </div>

        <div aria-hidden="true" className="glass-reflection pointer-events-none absolute inset-0 z-2" />

        <StreetShutter
          label={formatMessage(open ? t.shutterNone : t.shutterNoMatch, { term: quoted })}
          down={shut}
          wide={open}
          passKey={open ? passKey : 0}
          entranceDelay={entranceDelay}
        />
      </div>

      {!open && (
        <button
          type="button"
          aria-expanded="false"
          aria-controls={windowId}
          onClick={(event) => onOpen(store.slug, { focus: event.detail === 0 })}
          className="absolute inset-0 z-5 w-full cursor-pointer rounded-t-lg bg-transparent focus-visible:-outline-offset-4 max-md:rounded-lg"
        >
          <span className="sr-only">{formatMessage(t.look, { store: isolate(store.name) })}</span>
        </button>
      )}

      <span
        aria-hidden="true"
        className={cn(
          "tnum pointer-events-none absolute start-0 end-0 top-3.5 z-6 mx-auto grid h-7 w-fit min-w-7 place-items-center rounded-full bg-night-ink px-2 text-[0.82rem] font-bold text-canvas-white transition-[opacity,translate,scale] duration-350 ease-spring",
          "max-md:end-[98px] max-md:start-auto max-md:top-1/2 max-md:mx-0",
          !open && hits.length ? "translate-y-0 scale-100 opacity-100" : "translate-y-1.5 scale-80 opacity-0",
          "max-md:-translate-y-1/2",
        )}
      >
        {hits.length ? formatNumber(hits.length, locale) : ""}
      </span>
    </li>
  );
}
