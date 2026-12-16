import Link from "next/link";
import StoreName from "@/app/components/global/StoreName";
import StorePhoto from "@/app/components/global/StorePhoto";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type StoresNearbyProps = {
  locale: Locale;
  /** Stores the filter left out, in street order. */
  stores: StoreCard[];
};

/*
  "Other stores on the street": a short row under a filtered directory that
  shows almost nothing, so the page ends on a next step and not on empty
  pavement. Each tile is one link: the store's photo with its name under it.
*/
export default function StoresNearby({ locale, stores }: StoresNearbyProps) {
  const t = getTranslations(locale, "directory").nearby;

  return (
    <section aria-labelledby="stores-nearby" className="pt-8">
      <h2 id="stores-nearby" className="mb-4 text-[1.25rem] font-bold">
        {t.title}
      </h2>
      <ul className="grid grid-cols-5 gap-x-[22px] gap-y-5 max-md:grid-cols-3 max-sm:gap-x-3.5">
        {stores.map((store) => (
          <li key={store.slug} style={storeThemeStyle(store.theme)}>
            <Link href={routes.store(locale, store.slug)} className="group block no-underline">
              <StorePhoto store={store} size={220} className="h-24 w-full rounded-[14px]" />
              <StoreName
                store={store}
                role="phoneStrip"
                className="mt-2 block wrap-anywhere text-store-tx decoration-2 underline-offset-4 group-hover:underline"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
