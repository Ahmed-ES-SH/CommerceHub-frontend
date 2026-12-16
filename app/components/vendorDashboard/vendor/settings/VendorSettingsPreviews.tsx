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
import type { VendorStoreSettings } from "@/app/lib/dashboard/vendorTypes";
import { routes } from "@/app/lib/global/routes";

/*
  Where shoppers see the store (build notes 8): the shopfront, the street
  directory and the bag in one low row, changing as the seller types. The
  store's own colors and face are the only thing of the store on the page. A
  store that isn't open yet keeps its shutter down. A phone leaves out the
  bag. The color and the typeface are changed on Store theme, so the link
  leads there.
*/
export default function VendorSettingsPreviews({
  settings,
  state,
}: {
  settings: VendorStoreSettings;
  state: VendorSettingsFormState;
}) {
  const t = useTranslation("storeSettings.previews");
  const locale = useLocale();
  const name = state.name.trim() || state.saved.name;
  const { typeface: face, primary_color: color } = settings.theme;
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
        <Link
          href={routes.vendor.theme(locale)}
          className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-awning-cobalt hover:underline"
        >
          {t.changeLook}
        </Link>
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
            openingSoon={settings.status === "active" ? undefined : t.openingSoon}
            photoUrl={state.photo.url}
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
              photoUrl={state.photo.url}
              logoUrl={state.logo.url}
              category={settings.category}
              products={formatPlural(t.products, settings.product_count, locale)}
            />
          </div>
        </div>
        <div className={`${column} max-md:hidden`}>
          <span className={label}>{t.bags}</span>
          <VendorStoreBag name={name} color={color} face={face} handle="tote" />
        </div>
      </div>
    </section>
  );
}
