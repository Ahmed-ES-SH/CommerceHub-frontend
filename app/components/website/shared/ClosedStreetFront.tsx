"use client";

import type { ReactNode } from "react";
import ClosedFrontGoods from "@/app/components/website/shared/ClosedFrontGoods";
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
  /** The product whose photo stands behind the glass. Without it, the category's icon does. */
  product?: ProductCard;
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
  running down the glass, a photo of what it sells and the shutter over the
  top. The street shows it inside the front; the error pages show it as their
  street. The name and the goods stay mounted while the front opens, so they
  fade back in when it closes.
*/
export default function ClosedStreetFront({
  store,
  product,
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

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-5 grid justify-items-center transition-opacity delay-250 duration-300",
          "group-data-[state=open]/front:invisible group-data-[state=open]/front:opacity-0 group-data-[state=open]/front:transition-none",
          "max-md:top-2.5 max-md:bottom-0 max-md:items-center max-md:justify-items-start max-md:ps-4",
        )}
      >
        {/* Vertical names run top to bottom in both languages; the strip follows the page. */}
        <span
          style={{
            ...storeNameStyle(store.theme.face, "verticalName"),
            ...storeNameSizes(store.theme.face, "verticalName", "phoneStrip"),
          }}
          className="writing-vertical [direction:ltr] text-(length:--name-lg) whitespace-nowrap text-store-tx max-md:[direction:inherit] max-md:text-(length:--name-sm) max-md:[writing-mode:horizontal-tb]"
        >
          <bdi>{store.name}</bdi>
        </span>
      </span>

      <ClosedFrontGoods
        product={product}
        categorySlug={store.category.slug}
        match={term ? hits.length > 0 : null}
      />

      {children}

      <div aria-hidden="true" className="glass-reflection pointer-events-none absolute inset-0 z-2" />

      <StreetShutter
        label={term ? formatMessage(open ? t.shutterNone : t.shutterNoMatch, { term: quoted }) : ""}
        down={shut}
        wide={open}
        passKey={passKey}
        entranceDelay={entranceDelay}
      />
    </>
  );
}
