import Image from "next/image";
import PillLink from "@/app/components/website/shared/PillLink";
import StoreName from "@/app/components/website/shared/StoreName";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { isolate } from "@/app/helpers/global/isolate";
import { storeNameSizes } from "@/app/helpers/website/storeNameSizes";
import { storeThemeStyle } from "@/app/helpers/website/storeThemeStyle";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/website/routes";
import type { StoreCard } from "@/app/lib/website/types";

type StoreDirectoryRowProps = { locale: Locale; store: StoreCard };

/*
  One row of the store directory (DESIGN.md, Store Directory): a 10px post
  in the store's `c`, its logo (40px tall) when it has one, its name in its
  own face at 1.6 × fs in `tx`, description and exact product count in Dusk
  Ink, and a line "Visit" button. The row mirrors in Arabic (post on the right).
*/
export default function StoreDirectoryRow({ locale, store }: StoreDirectoryRowProps) {
  const t = getTranslations(locale, "common").store;
  const href = routes.store(locale, store.slug);

  return (
    <li
      style={storeThemeStyle(store.theme)}
      className="grid grid-cols-[10px_minmax(0,1.2fr)_minmax(0,1fr)_auto] items-center gap-[26px] border-b border-kerb-line py-[22px] max-md:grid-cols-[8px_minmax(0,1fr)_auto] max-md:gap-x-[18px] max-md:gap-y-2"
    >
      <span aria-hidden="true" className="self-stretch rounded-[3px] bg-store max-md:row-span-2" />
      <div className="flex min-w-0 items-center gap-3 justify-self-start">
        {store.logo && (
          <Image
            src={store.logo.urls}
            alt=""
            width={160}
            height={40}
            unoptimized
            className="h-10 w-auto shrink-0"
          />
        )}
        <StoreName
          store={store}
          role="directory"
          href={href}
          style={storeNameSizes(store.theme.face, "directory", "directoryCompact")}
          className="text-(length:--name-lg) text-store-tx no-underline decoration-2 underline-offset-4 hover:underline max-sm:text-(length:--name-sm)"
        />
      </div>
      <p className="text-dusk-ink max-md:col-start-2 max-md:row-start-2">
        <bdi>{store.description}</bdi>
        <span className="tnum block text-[0.88rem]">
          {formatPlural(t.products, store.product_count, locale)}
        </span>
      </p>
      <PillLink
        href={href}
        aria-label={formatMessage(t.visitLabel, { store: isolate(store.name) })}
        className="max-md:col-start-3 max-md:row-span-2 max-md:row-start-1"
      >
        {t.visit}
      </PillLink>
    </li>
  );
}
