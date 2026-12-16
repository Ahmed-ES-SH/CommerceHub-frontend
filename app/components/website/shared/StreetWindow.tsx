"use client";

import PillLink from "@/app/components/global/PillLink";
import StreetPlinths from "@/app/components/website/shared/StreetPlinths";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { quotedTerm } from "@/app/helpers/website/quotedTerm";
import { routes } from "@/app/lib/global/routes";
import type { ProductCard, StoreCard } from "@/app/lib/global/catalogTypes";

type StreetWindowProps = {
  store: StoreCard;
  /** The settled search term, or "" when nothing is searched. */
  term: string;
  /** This store's matches for `term`. */
  hits: ProductCard[];
  /** What the window shows when nothing here matches. */
  display: ProductCard[];
};

const PLINTHS = 3;

/*
  The open front's shop window (DESIGN.md, The Street): lettering at the
  top (description, a meta line, "Visit {store}") and up to three plinths.
  While searching it shows this store's matches, or what it does sell.
*/
export default function StreetWindow({ store, term, hits, display }: StreetWindowProps) {
  const locale = useLocale();
  const t = useTranslation("street");
  const common = useTranslation("common");

  const products = (hits.length ? hits : display).slice(0, PLINTHS);
  const quoted = quotedTerm(common.search.quote, term);
  const storeName = <bdi>{store.name}</bdi>;

  let meta;
  if (!term) {
    meta = formatMessage(t.windowIntro, {
      products: formatPlural(common.store.products, store.product_count, locale),
    });
  } else if (hits.length) {
    meta = richMessage(formatPlural(t.windowMatches, hits.length, locale), { term: quoted });
  } else {
    meta = richMessage(t.windowNoMatch, { term: quoted, store: storeName });
  }

  return (
    <>
      <div className="grid justify-items-start gap-x-5 md:grid-cols-[minmax(0,1fr)_auto]">
        <p className="max-w-[40ch] text-[1.08rem] font-semibold">
          <bdi>{store.description}</bdi>
        </p>
        <p className="tnum text-[0.92rem] wrap-anywhere opacity-78 md:col-span-full">{meta}</p>
        <PillLink
          variant="lineSmall"
          href={routes.store(locale, store.slug)}
          className="max-md:mt-2.5 md:col-start-2 md:row-start-1"
        >
          {richMessage(common.store.visitLabel, { store: storeName })}
        </PillLink>
      </div>
      <StreetPlinths products={products} locale={locale} />
    </>
  );
}
