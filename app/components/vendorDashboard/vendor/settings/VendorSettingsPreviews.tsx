"use client";

import Link from "next/link";
import StoreFrontPreview from "@/app/components/global/StoreFrontPreview";
import VendorStoreBag from "@/app/components/vendorDashboard/shared/VendorStoreBag";
import VendorStoreDirectory from "@/app/components/vendorDashboard/shared/VendorStoreDirectory";
import { storeLayerStyle } from "@/app/helpers/dashboard/storeLayerStyle";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { VendorSettingsFormState } from "@/app/hooks/dashboard/useVendorSettingsForm";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { StoreTheme } from "@/app/lib/global/catalogTypes";
import { routes } from "@/app/lib/global/routes";

/*
  Where shoppers see the store (build notes 8): the shopfront, the street
  directory and the bag in one low row, changing as the seller types. The
  store's own colors and face are the only thing of the store on the page. A
  store that isn't open yet keeps its shutter down. A phone leaves out the
  bag. The color and the typeface are changed on Store theme, so the link
  leads there; a suspended store can't change them and has no link.
*/
export default function VendorSettingsPreviews({
  state,
  look,
  productCount,
}: {
  state: VendorSettingsFormState;
  /** The colors, typeface and bag shoppers get (catalogMappers.mapTheme). */
  look: StoreTheme;
  productCount: number;
}) {
  const t = useTranslation("storeSettings.previews");
  const locale = useLocale();
  const name = state.name.trim() || state.saved.name;
  const { face, primary_color: color, bag } = look;
  const label = "text-[0.9rem] font-semibold text-dusk-ink";
  const column = "flex min-w-0 flex-col gap-2.5";

  return (
    <section
      aria-labelledby="settings-previews-heading"
      className="flex flex-col gap-3 rounded-2xl border border-kerb-line bg-canvas-white p-6 max-sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 id="settings-previews-heading" className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:120%]">
          {t.title}
        </h2>
        {state.status !== "suspended" && (
          <Link
            href={routes.vendor.theme(locale)}
            className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
          >
            {t.changeLook}
          </Link>
        )}
      </div>
      <div
        style={storeLayerStyle(color)}
        className="grid gap-x-8 gap-y-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto]"
      >
        <div className={column}>
          <span className={label}>{t.front}</span>
          <StoreFrontPreview
            name={name}
            color={color}
            face={face}
            openingSoon={state.status === "active" ? undefined : t.openingSoon}
            className="h-40 w-full px-2"
          />
        </div>
        <div className={column}>
          <span className={label}>{t.directory}</span>
          <div className="my-auto">
            <VendorStoreDirectory
              name={name}
              description={state.description.trim()}
              color={color}
              face={face}
              photo={null}
              logoUrl={state.logo.url}
              products={formatPlural(t.products, productCount, locale)}
            />
          </div>
        </div>
        <div className={`${column} max-md:hidden`}>
          <span className={label}>{t.bags}</span>
          <VendorStoreBag name={name} color={color} face={face} handle={bag.handle} />
        </div>
      </div>
    </section>
  );
}
