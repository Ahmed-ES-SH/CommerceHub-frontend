import type { CSSProperties } from "react";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

type StoreUnavailableShopProps = {
  locale: Locale;
  /** The suspended store. */
  name: string;
};

/*
  The closed shop (build notes 15): the shutter is already down when the
  page opens and never rolls up. The API sends no color and no typeface for
  a suspended store, so the band is Night Ink, the slats are dark
  grey-blue and the name is in the platform face.
*/
export default function StoreUnavailableShop({ locale, name }: StoreUnavailableShopProps) {
  const t = getTranslations(locale, "errorPages").storeUnavailable;

  return (
    <section aria-labelledby="closed-shop-heading">
      <div className="flex h-[88px] items-center rounded-t-2xl bg-night-ink px-8 max-sm:px-4">
        <h2
          id="closed-shop-heading"
          className="min-w-0 truncate text-[2.4rem] leading-none font-bold text-canvas-white max-sm:text-[1.6rem]"
        >
          <bdi>{name}</bdi>
        </h2>
      </div>
      <div
        style={{ "--store-c": "var(--dusk-ink)" } as CSSProperties}
        className="relative h-[320px] overflow-hidden border-x-[14px] border-night-ink max-sm:h-[200px] max-sm:border-x-8"
      >
        <div aria-hidden="true" className="shutter-slats absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[7px] bg-[color-mix(in_oklab,var(--store-c)_40%,var(--night-ink))]"
        />
        <div className="absolute inset-0 grid place-items-center px-6">
          <p
            className="rounded-md border-2 border-ink-rule bg-night-ink px-9 py-4 text-center font-heading text-[1.75rem] leading-none font-extrabold text-canvas-white max-sm:text-[1.3rem]"
            style={{ fontVariationSettings: "'wdth' 118" }}
          >
            {t.shopLabel}
          </p>
        </div>
      </div>
      <div aria-hidden="true" className="kerb" />
    </section>
  );
}
