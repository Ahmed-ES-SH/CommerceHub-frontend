"use client";

import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type Props = {
  locale: Locale;
  empty: boolean;
  showLede: boolean;
};

export default function CartAwning({ locale, empty, showLede }: Props) {
  const t = useTranslation("cart");
  return (
    <header className="awning-compact focus-on-dark z-2">
      <div className="site-wrap flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
        <div className="flex flex-col gap-2">
          <h1 id="cart-heading" tabIndex={-1} className="text-tool-title">
            {empty ? t.emptyTitle : t.title}
          </h1>
          {empty && <p className="max-w-[52ch] text-lg text-awning-mist">{t.emptyText}</p>}
          {!empty && showLede && <p className="max-w-[52ch] text-lg text-awning-mist">{t.lede}</p>}
        </div>
        {empty && (
          <PillLink href={routes.stores(locale)} variant="accent" className="self-start sm:self-auto">
            {t.browseStores}
          </PillLink>
        )}
      </div>
    </header>
  );
}
