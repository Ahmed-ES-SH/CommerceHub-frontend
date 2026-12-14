import Image from "next/image";
import type { ReactNode } from "react";
import PillLink from "@/app/components/global/PillLink";
import StoreName from "@/app/components/global/StoreName";
import { storeNameSizes } from "@/app/helpers/global/storeNameSizes";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import type { StoreCard } from "@/app/lib/global/catalogTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { useTranslation } from "@/app/hooks/global/useTranslations";

type UnsubscribeShopWindowProps = {
  store: StoreCard;
  locale: Locale;
  /** The white panel: the question, or what happened. */
  children: ReactNode;
};

/*
  The open shop the unsubscribe link belongs to (build notes 21): its fascia
  with its name and description, its photo in the window's tint, and the
  white panel beside it. On a phone the panel comes before the photo, so the
  buttons are seen without scrolling. Store colour stays on the shop only.
*/
export default function UnsubscribeShopWindow({ store, locale, children }: UnsubscribeShopWindowProps) {
  const t = useTranslation("unsubscribe.shop");

  return (
    <section aria-labelledby="unsubscribe-store" style={storeThemeStyle(store.theme)}>
      <div className="flex min-h-20 flex-wrap items-center justify-between gap-x-5 gap-y-3 rounded-t-2xl bg-store px-7 py-3 text-store-on max-sm:min-h-16 max-sm:px-4">
        <div className="flex min-w-0 flex-wrap items-baseline gap-x-5 gap-y-1">
          <h2 id="unsubscribe-store" className="min-w-0">
            <StoreName
              store={store}
              role="directory"
              style={storeNameSizes(store.theme.face, "directory", "directoryCompact")}
              className="block text-(length:--name-lg) max-sm:text-(length:--name-sm)"
            />
          </h2>
          <p className="text-[1rem] opacity-95">
            <bdi>{store.description}</bdi>
          </p>
        </div>
        <PillLink
          href={routes.store(locale, store.slug)}
          className="border-store-on text-store-on hover:bg-store-on hover:text-store"
        >
          {t.visit}
          <span className="sr-only">
            <bdi>{store.name}</bdi>
          </span>
        </PillLink>
      </div>

      <div className="border-x-[12px] border-store bg-store-tint p-6 max-sm:border-x-8 max-sm:p-3">
        <div className="grid gap-6 lg:grid-cols-[580px_minmax(0,1fr)]">
          <div className="relative order-2 h-[300px] overflow-hidden rounded-xl lg:order-1 lg:h-[480px]">
            <Image
              src={store.hero_image.url}
              alt={store.hero_image.alt_text}
              fill
              sizes="(max-width: 1080px) 100vw, 580px"
              className="object-cover"
            />
          </div>
          <div className="order-1 lg:order-2">{children}</div>
        </div>
      </div>
      <div aria-hidden="true" className="kerb" />
    </section>
  );
}
