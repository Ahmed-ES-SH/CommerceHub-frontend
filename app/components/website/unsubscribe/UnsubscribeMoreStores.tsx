import StoreDirectoryRow from "@/app/components/website/shared/StoreDirectoryRow";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { directoryList } from "@/app/lib/website/directoryRow";

type UnsubscribeMoreStoresProps = {
  locale: Locale;
  stores: StoreCard[];
};

/*
  "More fronts on the street" on the invalid-link page (build notes 21): the
  store directory's rows fill the page, with each store's photo and name.
*/
export default function UnsubscribeMoreStores({ locale, stores }: UnsubscribeMoreStoresProps) {
  if (stores.length === 0) return null;
  const t = getTranslations(locale, "unsubscribe");

  return (
    <section aria-labelledby="unsubscribe-more-stores" className="flex flex-col gap-4">
      <h2 id="unsubscribe-more-stores" className="text-xl font-bold text-night-ink">
        {t.moreStores.title}
      </h2>
      <ul className={directoryList}>
        {stores.map((store) => (
          <StoreDirectoryRow key={store.slug} locale={locale} store={store} />
        ))}
      </ul>
    </section>
  );
}
