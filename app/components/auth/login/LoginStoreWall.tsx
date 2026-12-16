"use client";

import StoreName from "@/app/components/global/StoreName";
import StorePhoto from "@/app/components/global/StorePhoto";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StoreCard } from "@/app/lib/global/catalogTypes";

/** What the wall needs of a store: its photo, name and colors. */
export type LoginStore = Pick<
  StoreCard,
  "slug" | "name" | "theme" | "hero_image" | "logo" | "category"
>;

type LoginStoreWallProps = { stores: LoginStore[] };

/*
  The start panel: the tagline, the lede and a wall of six real stores, two
  by three, filling the rest of the column. Each tile is the store's photo
  with its name in its own face under it. The wall is decoration, not
  navigation, so it holds no links. Below 1080px the whole panel is hidden
  and the form starts near the top of the page.
*/
export default function LoginStoreWall({ stores }: LoginStoreWallProps) {
  const t = useTranslation("auth.login");

  return (
    <div className="hidden flex-col bg-awning-mist p-10 lg:flex">
      <p className="max-w-[16ch] text-headline text-night-ink">{t.heroTitle}</p>
      <p className="mt-3 max-w-[52ch] text-[0.95rem] text-night-ink">{t.heroLede}</p>
      <ul className="mt-8 grid min-h-0 flex-1 grid-cols-2 grid-rows-3 gap-3">
        {stores.map((store) => (
          <li
            key={store.slug}
            style={storeThemeStyle(store.theme)}
            className="flex min-h-0 flex-col gap-2"
          >
            <StorePhoto store={store} size={320} className="min-h-0 w-full flex-1 rounded-[14px]" />
            <StoreName store={store} role="phoneStrip" className="block truncate text-store-tx" />
          </li>
        ))}
      </ul>
    </div>
  );
}
