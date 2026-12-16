import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import StorePhoto from "@/app/components/global/StorePhoto";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { isolate } from "@/app/helpers/global/isolate";
import { storeNameSizes } from "@/app/helpers/global/storeNameSizes";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { directoryPhoto } from "@/app/lib/global/directoryPhoto";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";
import { directoryRow } from "@/app/lib/website/directoryRow";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

type StoreDirectoryRowProps = { locale: Locale; store: StoreCard };

/*
  One row of the store directory (DESIGN.md, Store Directory): a 10px post
  in the store's `c`, its photo, its name in its own face at 1.6 × fs in
  `tx`, its description and exact product count in Dusk Ink, and a line
  "Visit" button. The description stands beside the name from 1080px up and
  under it below. On phones the name runs over the button's column too, so it
  keeps to one line. The row mirrors in Arabic (post on the right).
*/
export default function StoreDirectoryRow({ locale, store }: StoreDirectoryRowProps) {
  const t = getTranslations(locale, "common").store;
  const href = routes.store(locale, store.slug);

  return (
    <li style={storeThemeStyle(store.theme)} className={directoryRow}>
      <span aria-hidden="true" className="self-stretch rounded-[3px] bg-store max-sm:row-span-2" />
      <StorePhoto store={store} size={96} className={cn(directoryPhoto, "max-sm:row-span-2")} />
      <div className="min-w-0 max-sm:contents lg:contents">
        <StoreName
          store={store}
          role="directory"
          href={href}
          style={storeNameSizes(store.theme.face, "directory", "directoryCompact")}
          className="min-w-0 text-(length:--name-lg) wrap-anywhere text-store-tx no-underline decoration-2 underline-offset-4 hover:underline max-sm:col-span-2 max-sm:text-(length:--name-sm)"
        />
        <p className="mt-1.5 flex min-w-0 flex-wrap gap-x-3 text-dusk-ink lg:mt-0 lg:flex-col">
          <bdi>{store.description}</bdi>
          <span className="tnum text-[0.88rem] leading-[1.75]">
            {formatPlural(t.products, store.product_count, locale)}
          </span>
        </p>
      </div>
      <PillLink href={href} aria-label={formatMessage(t.visitLabel, { store: isolate(store.name) })}>
        {t.visit}
      </PillLink>
    </li>
  );
}
