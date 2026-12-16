"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import ErrorPageClosedFront from "@/app/components/global/errors/ErrorPageClosedFront";
import ErrorPageEmptySpace from "@/app/components/global/errors/ErrorPageEmptySpace";
import ClosedStreetFront from "@/app/components/website/shared/ClosedStreetFront";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { ProductCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import {
  frontFascia,
  frontGlass,
  frontItem,
  frontOverlay,
  type ClosedFrontShop,
} from "@/app/lib/global/streetFront";

type ErrorStreetProps = {
  /** The shops on the street, in their fixed order. */
  stores: ClosedFrontShop[];
  /** "empty": the dashed space; "closed": a front whose shutter stayed half down. */
  empty: "empty" | "closed";
  /** The words in the empty space, or on the half-down shutter. */
  emptyLabel: string;
  /** The shops' window products, by store slug, when the page has them. */
  windows?: Record<string, ProductCard[]>;
};

// The empty space stands where the fourth shop would be.
const EMPTY_SLOT = 3;

/*
  The street of the error pages (DESIGN.md, The Street): the same
  shopfronts as the home page, closed, with one space left for what is
  missing. Each front is a link to its store, so a press opens the shop.
  Without the shops, the empty space takes the whole width.
*/
export default function ErrorStreet({ stores, empty, emptyLabel, windows }: ErrorStreetProps) {
  const locale = useLocale();
  const t = useTranslation("errorPages.street");
  const common = useTranslation("common");

  if (stores.length === 0) {
    return (
      <div>
        <ErrorPageEmptySpace label={emptyLabel} />
        <p className="mt-3 text-[0.95rem] text-dusk-ink">{t.note}</p>
      </div>
    );
  }

  // The space stands where the fourth shop would be, or last when the
  // street is shorter than that.
  const gapIndex = Math.min(EMPTY_SLOT, stores.length);
  const gap = (
    <li className="flex min-w-0 grow-[1.79] basis-0 flex-col">
      {empty === "empty" ? (
        <ErrorPageEmptySpace label={emptyLabel} />
      ) : (
        <ErrorPageClosedFront label={emptyLabel} />
      )}
    </li>
  );

  return (
    <div>
      <ul
        aria-label={t.label}
        className="flex h-[440px] gap-3 max-md:h-auto max-md:flex-col max-md:gap-2"
      >
        {stores.map((store, index) => (
          <Fragment key={store.slug}>
            {index === gapIndex && gap}
            {streetFront(store, locale, common.store.visitLabel, windows)}
          </Fragment>
        ))}
        {gapIndex === stores.length && gap}
      </ul>
      <div aria-hidden="true" className="kerb relative z-4 -mx-2.5" />
      <div aria-hidden="true" className="-mx-2.5 h-[22px] rounded-b-md bg-pavement-deep" />
      <p className="mt-3 text-[0.95rem] text-dusk-ink">{t.note}</p>
    </div>
  );
}

/** One shopfront of the error street: the closed look, and a link to the store. */
function streetFront(
  store: ClosedFrontShop,
  locale: Locale,
  visitLabel: string,
  windows?: Record<string, ProductCard[]>,
): ReactNode {
  return (
    <li data-state="closed" style={storeThemeStyle(store.theme)} className={frontItem}>
      <div className={frontFascia} />
      <div className={frontGlass}>
        <ClosedStreetFront
          store={store}
          product={windows?.[store.slug]?.[0]}
          term=""
          hits={[]}
          open={false}
          shut={false}
          passKey={0}
          entranceDelay={null}
        />
      </div>
      <Link href={routes.store(locale, store.slug)} className={frontOverlay}>
        <span className="sr-only">
          {formatMessage(visitLabel, { store: isolate(store.name) })}
        </span>
      </Link>
    </li>
  );
}
