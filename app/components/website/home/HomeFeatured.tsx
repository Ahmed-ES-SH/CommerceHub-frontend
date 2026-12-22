"use client";

import type { ReactNode } from "react";
import HomeClearSearch from "@/app/components/website/home/HomeClearSearch";
import HomeFeaturedContent from "@/app/components/website/home/HomeFeaturedContent";
import SectionHead from "@/app/components/website/shared/SectionHead";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useDelayedFlag } from "@/app/hooks/global/useDelayedFlag";
import { useHomeHasFeatured } from "@/app/hooks/global/useHomeHasFeatured";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useHomeSearch } from "@/app/hooks/website/useHomeSearch";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";

/** A search slower than this says that it is still looking. */
const WAITING_AFTER_MS = 250;

/*
  "Featured this week". Once a search settles, its results replace this grid
  in place (DESIGN.md, Layout), or a message says what to try. With nothing
  featured and no search, the section is absent (build notes 14).
*/
export default function HomeFeatured() {
  const locale = useLocale();
  const t = useTranslation("home.featured");
  const common = useTranslation("common");
  const { term, results, hitsByStore, searching, failed } = useHomeSearch();
  const hasFeatured = useHomeHasFeatured();
  const waiting = useDelayedFlag(searching, WAITING_AFTER_MS);

  if (!term && !failed && !hasFeatured) return null;

  const quoted = <bdi>{formatMessage(common.search.quote, { term })}</bdi>;

  let title: ReactNode = t.title;
  let lede: string | undefined = t.lede;
  if (failed) {
    title = t.failedTitle;
    lede = undefined;
  } else if (term) {
    title = richMessage(results.length ? t.resultsTitle : t.emptyHeading, { term: quoted });
    lede = results.length
      ? formatMessage(t.resultsLede, {
          products: formatPlural(common.store.products, results.length, locale),
          stores: formatPlural(common.store.stores, Object.keys(hitsByStore).length, locale),
        })
      : undefined;
  }

  return (
    <section id="featured" aria-labelledby="featured-heading" className="scroll-mt-20 pt-section">
      <div className="site-wrap">
        <SectionHead
          id="featured-heading"
          title={title}
          lede={waiting ? t.searching : lede}
          link={results.length ? { href: routes.search(locale, term), label: t.seeEvery } : undefined}
          action={results.length ? <HomeClearSearch /> : undefined}
          rail
        />
        <div aria-busy={searching} className={cn("transition-opacity duration-150", waiting && "opacity-60")}>
          <HomeFeaturedContent />
        </div>
      </div>
    </section>
  );
}
