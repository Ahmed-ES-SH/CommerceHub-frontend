import Image from "next/image";
import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import StorePhoto from "@/app/components/global/StorePhoto";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { isolate } from "@/app/helpers/global/isolate";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

type StoreUnavailableStoreCardProps = {
  locale: Locale;
  /** The store that can be visited now. */
  store: StoreCard;
};

/*
  One store that stands open (build notes 15): its name on its own band, its
  photo, what it sells and a way in. A store without a photo of its own gets
  the picture StorePhoto picks. On a narrow screen the card becomes a strip
  with the name and the button, like the fronts on the street; only one of the
  two is on screen at a time.
*/
export default function StoreUnavailableStoreCard({ locale, store }: StoreUnavailableStoreCardProps) {
  const common = getTranslations(locale, "common").store;
  const href = routes.store(locale, store.slug);
  const visitLabel = formatMessage(common.visitLabel, { store: isolate(store.name) });

  return (
    <li style={storeThemeStyle(store.theme)} className="flex flex-col">
      <div className="flex h-[66px] items-center gap-3 border-b border-kerb-line md:hidden">
        <span aria-hidden="true" className="h-[66px] w-3.5 flex-none rounded-es-lg bg-store" />
        <StoreName
          store={store}
          role="directoryCompact"
          className="min-w-0 flex-1 truncate text-store-tx"
        />
        <PillLink
          variant="lineSmall"
          href={href}
          aria-label={visitLabel}
          className="min-h-11"
        >
          {common.visit}
        </PillLink>
      </div>

      <div className="hidden flex-col md:flex">
        <div className="flex h-14 items-center rounded-t-2xl bg-store px-5">
          <StoreName store={store} role="fascia" className="min-w-0 truncate text-store-on" />
        </div>
        <div className="flex flex-1 flex-col justify-between gap-4 border-x-[10px] border-store bg-store-tint p-5">
          {store.hero_image.is_stand_in ? (
            <StorePhoto store={store} size={600} className="h-[160px] w-full rounded-xl" />
          ) : (
            <Image
              src={store.hero_image.url}
              alt={store.hero_image.alt_text}
              width={600}
              height={250}
              className="h-[160px] w-full rounded-xl object-cover"
            />
          )}
          <div className="flex flex-col gap-1">
            <p className="text-[1rem] font-semibold text-night-ink">
              <bdi>{store.description}</bdi>
            </p>
            <p className="tnum text-[0.9rem] text-dusk-ink">
              {formatPlural(common.products, store.product_count, locale)}
            </p>
          </div>
          <PillLink variant="lineSmall" href={href} aria-label={visitLabel}>
            {common.visit}
          </PillLink>
        </div>
        <div aria-hidden="true" className="kerb" />
      </div>
    </li>
  );
}
