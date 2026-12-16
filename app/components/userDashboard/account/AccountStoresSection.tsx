"use client";

import Link from "next/link";
import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import StorePhoto from "@/app/components/global/StorePhoto";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { storeNameSizes } from "@/app/helpers/global/storeNameSizes";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AccountStreetStore } from "@/app/lib/dashboard/accountTypes";
import { directoryPhoto } from "@/app/lib/global/directoryPhoto";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  "Stores on your street": a short directory of storefronts, in their own
  colors, faces and photos, linking into the shops.
*/
export default function AccountStoresSection({ stores }: { stores: AccountStreetStore[] }) {
  const t = useTranslation("account.stores");
  const common = useTranslation("common.store");
  const locale = useLocale();

  return (
    <section aria-labelledby="account-stores-heading">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <h2
            id="account-stores-heading"
            className="font-heading text-[1.9rem] leading-tight font-extrabold max-sm:text-[1.6rem]"
          >
            {t.title}
          </h2>
          <p className="mt-2 max-w-[54ch] text-dusk-ink">{t.text}</p>
        </div>
        <Link
          href={routes.stores(locale)}
          className="inline-flex min-h-11 items-center font-bold text-awning-cobalt underline underline-offset-4"
        >
          {t.all}
        </Link>
      </div>
      <ul className="border-t-2 border-night-ink">
        {stores.map((store) => {
          const href = routes.store(locale, store.slug);
          return (
            <li
              key={store.slug}
              style={storeThemeStyle(store.theme)}
              className="grid grid-cols-[10px_auto_minmax(0,1fr)_auto] items-center gap-x-5 border-b border-kerb-line py-4 max-sm:grid-cols-[8px_auto_minmax(0,1fr)] max-sm:gap-x-3.5"
            >
              <span
                aria-hidden="true"
                className="self-stretch rounded-[3px] bg-store max-sm:row-span-3"
              />
              <StorePhoto
                store={store}
                size={96}
                className={cn(directoryPhoto, "max-sm:row-span-2")}
              />
              <div className="min-w-0">
                <StoreName
                  store={store}
                  role="directory"
                  href={href}
                  style={storeNameSizes(store.theme.face, "directory", "directoryCompact")}
                  className="block text-(length:--name-lg) wrap-anywhere text-store-tx no-underline decoration-2 underline-offset-4 hover:underline max-sm:text-(length:--name-sm)"
                />
                <p className="mt-1.5 text-dusk-ink">
                  <bdi>{store.description}</bdi>
                </p>
              </div>
              <PillLink
                href={href}
                aria-label={formatMessage(common.visitLabel, { store: isolate(store.name) })}
                className="max-sm:col-span-2 max-sm:col-start-2 max-sm:mt-2 max-sm:justify-self-start"
              >
                {common.visit}
              </PillLink>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
