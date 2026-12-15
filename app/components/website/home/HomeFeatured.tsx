"use client";

import SectionHead from "@/app/components/website/shared/SectionHead";
import PillButton from "@/app/components/global/PillButton";
import ProductCard from "@/app/components/global/ProductCard";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useHomeHasFeatured } from "@/app/hooks/global/useHomeHasFeatured";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useHomeSearch } from "@/app/hooks/website/useHomeSearch";
import { routes } from "@/app/lib/global/routes";

/*
  "Featured this week". While a search runs, its results replace this grid
  in place (DESIGN.md, Layout), or an empty state says what to try. With
  nothing featured and no search, the section is absent (build notes 14).
*/
export default function HomeFeatured() {
  const locale = useLocale();
  const t = useTranslation("home.featured");
  const common = useTranslation("common");
  const { term, results, featured, hitsByStore, search, inputRef } = useHomeSearch();
  const hasFeatured = useHomeHasFeatured();

  if (!term && !hasFeatured) return null;

  const products = term ? results : featured;
  const quoted = <bdi>{formatMessage(common.search.quote, { term })}</bdi>;
  const lede = !term
    ? t.lede
    : results.length
      ? formatMessage(t.resultsLede, {
          products: formatPlural(common.store.products, results.length, locale),
          stores: formatPlural(common.store.stores, Object.keys(hitsByStore).length, locale),
        })
      : undefined;

  return (
    <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-20 pt-28 max-sm:pt-21">
      <div className="site-wrap">
        <SectionHead
          id="featured-heading"
          title={term ? richMessage(t.resultsTitle, { term: quoted }) : t.title}
          lede={lede}
          link={results.length ? { href: routes.search(locale, term), label: t.seeEvery } : undefined}
        />
        {products.length > 0 ? (
          <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} locale={locale} />
            ))}
          </div>
        ) : (
          <div className="rounded-[14px] border-2 border-dashed border-kerb-line p-9">
            <h3 className="mb-1.5 text-[1.25rem] font-bold">{t.emptyTitle}</h3>
            <p className="mb-4 text-dusk-ink">{t.emptyBody}</p>
            <PillButton
              onClick={() => {
                search("");
                inputRef.current?.focus();
              }}
            >
              {t.clear}
            </PillButton>
          </div>
        )}
      </div>
    </section>
  );
}
