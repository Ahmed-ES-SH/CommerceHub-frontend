"use client";

import VendorSettingsBag from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsBag";
import VendorSettingsDirectory from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsDirectory";
import VendorSettingsFront from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsFront";
import { vendorSettingsTheme } from "@/app/helpers/dashboard/vendorSettingsTheme";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import type { VendorSettingsFormState } from "@/app/hooks/dashboard/useVendorSettingsForm";
import { useLocale } from "@/app/hooks/global/useLocale";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { storeInitials } from "@/app/lib/dashboard/createStoreOptions";
import type { VendorStoreSettings } from "@/app/lib/dashboard/vendorTypes";

/*
  Where shoppers see the store (build notes 8): the shopfront, the street
  directory and the bag, changing as the seller types. The store's own
  colors and face are the only thing of the store on the page. On a phone
  the directory and the bag are hidden, so the shopfront has the room.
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
  const { saved, shownLogoUrl } = state;
  const name = state.name.trim() || saved.name;
  const face = settings.theme.typeface;
  const color = settings.theme.primary_color;
  const label = "text-[0.9rem] font-semibold text-dusk-ink";
  const card = "flex flex-col gap-4 rounded-xl bg-pavement p-5";

  return (
    <section aria-labelledby="settings-previews-heading" className="flex flex-col gap-4">
      <h2 id="settings-previews-heading" className="font-heading text-[1.4rem] leading-tight font-extrabold [font-stretch:120%]">
        {t.title}
      </h2>
      <div style={vendorSettingsTheme(color)} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[1.4fr_1.2fr_1fr]">
        <div className={card}>
          <span className={label}>{t.front}</span>
          <VendorSettingsFront
            name={name}
            color={color}
            face={face}
            open={settings.status === "active"}
            closedLabel={t.openingSoon}
          />
        </div>
        <div className={`${card} max-md:hidden`}>
          <span className={label}>{t.directory}</span>
          <VendorSettingsDirectory
            name={name}
            description={state.description.trim()}
            face={face}
            initials={storeInitials(name)}
            logoUrl={shownLogoUrl}
            products={formatPlural(t.products, settings.product_count, locale)}
          />
        </div>
        <div className={`${card} max-md:hidden`}>
          <span className={label}>{t.bags}</span>
          <VendorSettingsBag name={name} color={color} face={face} />
        </div>
      </div>
    </section>
  );
}
