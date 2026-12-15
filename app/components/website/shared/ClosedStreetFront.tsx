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
import { cn } from "@/app/lib/global/utils";
import type { ProductCard } from "@/app/lib/global/catalogTypes";

type ClosedStreetFrontProps = {
  /** The shop behind the glass. */
  store: ClosedFrontShop;
  /** The settled search term, or "" when nothing is searched. */
  term: string;
  /** This store's matches for `term`. */
  hits: ProductCard[];
  /** The store's goods on the glass. */
  display: ProductCard[];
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
  running down the glass, two of its goods and the shutter over the top. The
  street shows it inside the front; the error pages show it as their street.
  The name and the goods stay mounted while the front opens, so they fade
  back in when it closes.
*/
export default function ClosedStreetFront({
  store,
  term,
  hits,
  display,
  open,
  shut,
  passKey,
  entranceDelay,
  children,
}: ClosedStreetFrontProps) {
  const t = useTranslation("street");
  const common = useTranslation("common");
  const quoted = isolate(formatMessage(common.search.quote, { term }));
  const goods = display.slice(0, 2);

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
