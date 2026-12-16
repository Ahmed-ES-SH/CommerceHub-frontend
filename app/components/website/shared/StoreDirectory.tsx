import type { ReactNode } from "react";
import SectionHead, { type SectionHeadProps } from "@/app/components/website/shared/SectionHead";
import StoreDirectoryRow from "@/app/components/website/shared/StoreDirectoryRow";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { directoryList } from "@/app/lib/website/directoryRow";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

type StoreDirectoryProps = {
  locale: Locale;
  stores: StoreCard[];
  /** The heading row. Defaults to the home page's: an h2 with "See all stores". */
  heading?: Omit<SectionHeadProps, "id">;
  /** Between the heading row and the rows: the /stores category filter. */
  filter?: ReactNode;
  /** Shown in place of the rows when `stores` is empty. */
  empty?: ReactNode;
  /** After the rows: pagination, and other stores to visit. */
  children?: ReactNode;
  /** The space around the section. */
  className?: string;
};

/*
  The store directory (DESIGN.md, Store Directory): rows, not a card grid.
  A 2px Night Ink top rule, then one row per store, divided by Kerb Line
  hairlines. Used by the home page ("Every front on the street") and the
  /stores page.
*/
export default function StoreDirectory({
  locale,
  stores,
  heading,
  filter,
  empty,
  children,
  className = "pt-section",
}: StoreDirectoryProps) {
  const t = getTranslations(locale, "directory").home;
  const head = heading ?? {
    title: t.title,
    lede: t.lede,
    link: { href: routes.stores(locale), label: t.seeAll },
  };

  return (
    <section id="stores" aria-labelledby="stores-heading" className={className}>
      <div className="site-wrap">
        <SectionHead id="stores-heading" {...head} />
        {filter}
        {stores.length > 0 || !empty ? (
          <ul className={directoryList}>
            {stores.map((store) => (
              <StoreDirectoryRow key={store.slug} locale={locale} store={store} />
            ))}
          </ul>
        ) : (
          empty
        )}
        {children}
      </div>
    </section>
  );
}
