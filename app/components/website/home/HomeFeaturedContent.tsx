"use client";

import HomeClearSearch from "@/app/components/website/home/HomeClearSearch";
import HomeSearchMessage from "@/app/components/website/home/HomeSearchMessage";
import PillButton from "@/app/components/global/PillButton";
import ProductCard from "@/app/components/global/ProductCard";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { useHomeSearch } from "@/app/hooks/website/useHomeSearch";

// What stands under the section's heading: the featured products, the
// search's results, or a message with a way on when there is nothing to show.
export default function HomeFeaturedContent() {
  const locale = useLocale();
  const t = useTranslation("home.featured");
  const { term, results, featured, failed, retry, search } = useHomeSearch();
  const products = term ? results : featured;

  if (failed) {
    return (
      <HomeSearchMessage role="alert" body={t.failedBody}>
        <PillButton onClick={retry}>{t.retry}</PillButton>
        <HomeClearSearch />
      </HomeSearchMessage>
    );
  }
  if (!products.length) {
    return (
      <HomeSearchMessage title={t.emptyTitle} body={t.emptyBody}>
        {Object.values(t.emptyWords).map((word) => (
          <PillButton key={word} onClick={() => search(word, { now: true })}>
            {word}
          </PillButton>
        ))}
        <HomeClearSearch />
      </HomeSearchMessage>
    );
  }
  return (
    <div className="grid grid-cols-4 gap-x-[22px] gap-y-7 max-md:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-[22px]">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} locale={locale} className="scroll-stock" />
      ))}
    </div>
  );
}
