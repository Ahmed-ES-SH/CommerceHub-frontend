"use client";

import type { ReactNode } from "react";
import ProductIcon from "@/app/components/global/ProductIcon";
import StreetShutter from "@/app/components/website/shared/StreetShutter";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { storeNameSizes } from "@/app/helpers/global/storeNameSizes";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeNameStyle } from "@/app/lib/global/storeFaces";
import type { ClosedFrontShop } from "@/app/lib/global/streetFront";
import { storeCategoryIcon } from "@/app/lib/global/storeCategoryIcons";
import { cn } from "@/app/lib/global/utils";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type ClosedStreetFrontProps = {
  /** The shop behind the glass. */
  store: ClosedFrontShop;
  /** The settled search term, or "" when nothing is searched. */
  term: string;
  /** This store's matches for `term`. */
  hits: ProductCard[];
  /** True when the front stands open; a closed front shows only its look. */
  open: boolean;
  /** True when the shutter stays down: nothing here matches the search. */
  shut: boolean;
  /** Bumps each time a window opens, to pass its shutter down and up. */
  passKey: number;
  /** Milliseconds before this front's shutter rolls up on load; null after. */
  entranceDelay: number | null;
  /** The open window's content, when the front stands open. */
  children?: ReactNode;
};

/*
  The closed half of a shopfront (DESIGN.md, The Street): the store's name
  running down the glass, its category icon and the shutter over the top. The
  street shows it inside the front; the error pages show it as their street.
  The name and the icon stay mounted while the front opens, so they fade
  back in when it closes.
*/
export default function ClosedStreetFront({
  store,
  term,
  hits,
  open,
  shut,
  passKey,
  entranceDelay,
  children,
}: ClosedStreetFrontProps) {
  const t = useTranslation("street");
  const common = useTranslation("common");
  const quoted = isolate(formatMessage(common.search.quote, { term }));
  const categoryIcon = storeCategoryIcon(store.category.slug);

  return (
    <>
      <span
        aria-hidden="true"
        style={{
          ...storeNameStyle(store.theme.face, "verticalName"),
          ...storeNameSizes(store.theme.face, "verticalName", "phoneStrip"),
        }}
        className={cn(
          "writing-vertical absolute start-0 end-0 top-5 mx-auto w-fit [direction:ltr] max-md:[direction:inherit] text-(length:--name-lg) whitespace-nowrap text-store-tx transition-opacity delay-250 duration-300",
          "group-data-[state=open]/front:invisible group-data-[state=open]/front:opacity-0 group-data-[state=open]/front:transition-none",
          "max-md:end-auto max-md:start-4 max-md:top-1/2 max-md:mx-0 max-md:-translate-y-1/2 max-md:text-(length:--name-sm) max-md:[writing-mode:horizontal-tb]",
        )}
      >
        {/* Vertical names run top to bottom in both languages; the strip follows the page. */}
        <bdi>{store.name}</bdi>
      </span>

      {categoryIcon && (
        <div
          aria-hidden="true"
          className={cn(
            "absolute start-0 end-0 bottom-4 grid justify-items-center transition-opacity delay-250 duration-300",
            "group-data-[state=open]/front:invisible group-data-[state=open]/front:opacity-0 group-data-[state=open]/front:transition-none",
            "max-md:start-auto max-md:end-3.5 max-md:top-0 max-md:bottom-0 max-md:items-center",
          )}
        >
          <ProductIcon
            name={categoryIcon}
            stroke={5}
            className={cn(
              "size-[52px] text-store-tx transition-[opacity,scale] duration-300 ease-spring max-lg:size-10 max-md:size-[38px]",
              term && (hits.length ? "scale-112 opacity-100" : "opacity-25"),
            )}
          />
        </div>
      )}

      {children}

      <div aria-hidden="true" className="glass-reflection pointer-events-none absolute inset-0 z-2" />

      <StreetShutter
        label={formatMessage(open ? t.shutterNone : t.shutterNoMatch, { term: quoted })}
        down={shut}
        wide={open}
        passKey={passKey}
        entranceDelay={entranceDelay}
      />
    </>
  );
}
