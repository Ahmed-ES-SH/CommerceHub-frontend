import StoreUnavailableStoreCard from "@/app/components/website/shared/StoreUnavailableStoreCard";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";

type StoreUnavailableStoresProps = {
  locale: Locale;
  /** The stores that can be visited now, at most six of them. */
  stores: StoreCard[];
};

/*
  "Open on the street" (build notes 15): the stores that can still be
  visited. With none of them, the whole section stays away.
*/
export default function StoreUnavailableStores({ locale, stores }: StoreUnavailableStoresProps) {
  const t = getTranslations(locale, "errorPages").storeUnavailable;
  if (stores.length === 0) return null;

  return (
    <section aria-labelledby="open-street-heading" className="flex flex-col gap-6">
      <div className="flex flex-col gap-1.5">
        <h2 id="open-street-heading" className="text-headline">
          {t.openOnStreet}
        </h2>
        <p className="text-[1.05rem] text-dusk-ink">
          {formatPlural(t.openCount, stores.length, locale)}
        </p>
      </div>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stores.map((store) => (
          <StoreUnavailableStoreCard key={store.slug} locale={locale} store={store} />
        ))}
      </ul>
    </section>
  );
}
