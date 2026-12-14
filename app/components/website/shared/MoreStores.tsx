import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/** The slice of a store a street row shows, so the cart and a page can both fill it. */
export type MoreStore = Pick<StoreCard, "slug" | "name" | "theme"> & { description: string };

type MoreStoresProps = {
  /** The section's id, unique on the page it stands on. */
  id: string;
  title: string;
  /** "Visit" (the store's name follows it, hidden from sight). */
  visitLabel: string;
  stores: MoreStore[];
  locale: Locale;
};

/*
  "More fronts on the street" (DESIGN.md, The Street): one row per store, in
  its own colour and face, with its description and a way in. The cart shows
  the rows it does not hold a bag for; a page with nothing to sell fills the
  space with the first stores instead.
*/
export default function MoreStores({ id, title, visitLabel, stores, locale }: MoreStoresProps) {
  if (stores.length === 0) return null;

  return (
    <section aria-labelledby={id} className="border-t-2 border-night-ink pt-6">
      <h2 id={id} className="text-headline font-bold text-night-ink">
        {title}
      </h2>
      <ul className="mt-3">
        {stores.map((store) => (
          <li
            key={store.slug}
            style={storeThemeStyle(store.theme)}
            className={cn(
              "grid grid-cols-[10px_minmax(0,1.2fr)_minmax(0,1fr)_auto] items-center gap-5",
              "border-b border-kerb-line py-5 max-md:grid-cols-[8px_minmax(0,1fr)_auto]",
              "max-md:gap-x-4 max-md:gap-y-2",
            )}
          >
            <span aria-hidden="true" className="self-stretch rounded-sm bg-store max-md:row-span-2" />
            <StoreName
              store={store}
              role="directory"
              href={routes.store(locale, store.slug)}
              className="min-w-0 text-store-tx underline-offset-4 hover:underline"
            />
            <p className="text-dusk-ink max-md:col-start-2 max-md:row-start-2">
              <bdi>{store.description}</bdi>
            </p>
            <PillLink
              href={routes.store(locale, store.slug)}
              className="min-h-11 max-md:col-start-3 max-md:row-span-2 max-md:row-start-1"
            >
              {visitLabel}
              <span className="sr-only">
                <bdi>{store.name}</bdi>
              </span>
            </PillLink>
          </li>
        ))}
      </ul>
    </section>
  );
}
