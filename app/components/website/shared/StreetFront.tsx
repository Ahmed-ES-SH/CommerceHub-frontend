"use client";

import StoreName from "@/app/components/global/StoreName";
import ClosedStreetFront from "@/app/components/website/shared/ClosedStreetFront";
import StreetWindow from "@/app/components/website/shared/StreetWindow";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { isolate } from "@/app/helpers/global/isolate";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { OpenFront } from "@/app/hooks/website/useStreetFronts";
import { frontFascia, frontGlass, frontItem, frontOverlay } from "@/app/lib/global/streetFront";
import { cn } from "@/app/lib/global/utils";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";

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
  /** The store's window: the plinths when it stands open, the first product's photo when it is closed. */
  display: ProductCard[];
  /** Entrance delay for this front's shutter, or null once the street is open. */
  entranceDelay: number | null;
  onOpen: OpenFront;
};

/*
  One shopfront (DESIGN.md, The Street). Closed: a plain fascia over glass
  with the name running down it and its first product's photo; the whole front is a button.
  Open: the fascia carries the name and count, the glass is the shop window.
  Below 820px closed fronts become 52px strips.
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
  const windowId = `window-${store.slug}`;

  return (
    <li
      data-state={open ? "open" : "closed"}
      style={storeThemeStyle(store.theme)}
      className={frontItem}
    >
      <div className={frontFascia}>
        {open && (
          <>
            <StoreName id={`fascia-${store.slug}`} tabIndex={-1} store={store} role="fascia" className="outline-0" />
            <span className="tnum ms-auto text-[0.86rem] opacity-85">
              {formatPlural(common.store.products, store.product_count, locale)}
            </span>
          </>
        )}
      </div>

      <div className={frontGlass}>
        <ClosedStreetFront
          store={store}
          product={display[0]}
          term={term}
          hits={hits}
          open={open}
          shut={shut}
          passKey={passKey}
          entranceDelay={entranceDelay}
        >
          <div
            id={windowId}
            role="region"
            aria-labelledby={`fascia-${store.slug}`}
            hidden={!open}
            className="absolute inset-0 z-1 flex min-w-[540px] flex-col px-[26px] pt-[18px] max-lg:min-w-[440px] max-lg:px-5 max-md:static max-md:min-w-0 max-md:gap-[18px] max-md:px-4 max-md:pt-[18px]"
          >
            {open && <StreetWindow store={store} term={term} hits={hits} display={display} />}
          </div>
        </ClosedStreetFront>
      </div>

      {!open && (
        <button
          type="button"
          aria-expanded="false"
          aria-controls={windowId}
          onClick={(event) => onOpen(store.slug, { focus: event.detail === 0 })}
          className={frontOverlay}
        >
          <span className="sr-only">{formatMessage(t.look, { store: isolate(store.name) })}</span>
        </button>
      )}

      <span
        aria-hidden="true"
        className={cn(
          "tnum pointer-events-none absolute start-0 end-0 top-3.5 z-6 mx-auto grid h-7 w-fit min-w-7 place-items-center rounded-full bg-night-ink px-2 text-[0.82rem] font-bold text-canvas-white transition-[opacity,translate,scale] duration-350 ease-spring",
          // On a strip it is centered below the shutter's 10px housing, beside the photo.
          "max-md:end-[68px] max-md:start-auto max-md:top-[calc(50%+5px)] max-md:mx-0",
          !open && hits.length ? "translate-y-0 scale-100 opacity-100" : "translate-y-1.5 scale-80 opacity-0",
          "max-md:-translate-y-1/2",
        )}
      >
        {hits.length ? formatNumber(hits.length, locale) : ""}
      </span>
    </li>
  );
}
