"use client";

import PillLink from "@/app/components/global/PillLink";
import StreetPlinth from "@/app/components/website/shared/StreetPlinth";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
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
  Below 1080px the plinths slide sideways when they don't all fit.
  While searching it shows this store's matches, or what it does sell.
*/
export default function StreetWindow({ store, term, hits, display }: StreetWindowProps) {
  const locale = useLocale();
  const t = useTranslation("street");
  const common = useTranslation("common");

  const products = (hits.length ? hits : display).slice(0, PLINTHS);
  const quoted = <bdi>{formatMessage(common.search.quote, { term })}</bdi>;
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
      <div className="flex items-start justify-between gap-5 max-md:flex-col max-md:gap-2.5">
        <div className="min-w-0">
          <p className="max-w-[40ch] text-[1.08rem] font-semibold">
            <bdi>{store.description}</bdi>
          </p>
          <p className="tnum mt-0.5 max-w-[40ch] text-[0.92rem] wrap-anywhere opacity-78">{meta}</p>
        </div>
        <PillLink variant="lineSmall" href={routes.store(locale, store.slug)}>
          {richMessage(common.store.visitLabel, { store: storeName })}
        </PillLink>
      </div>
      <div className="mt-auto flex shrink-0 items-end gap-[18px] max-lg:-mx-5 max-lg:snap-x max-lg:snap-proximity max-lg:scroll-px-5 max-lg:gap-3 max-lg:overflow-x-auto max-lg:overflow-y-hidden max-lg:px-5 max-lg:[scrollbar-width:thin] max-lg:pointer-coarse:[scrollbar-width:none] max-md:-mx-4 max-md:scroll-px-4 max-md:px-4">
        {products.map((product, index) => (
          <StreetPlinth key={product.id} product={product} index={index} locale={locale} />
        ))}
      </div>
    </>
  );
}
