"use client";

import { Lock } from "lucide-react";
import VendorTypefaceCards from "@/app/components/vendorDashboard/shared/VendorTypefaceCards";
import StoreThemeBar from "@/app/components/vendorDashboard/vendor/theme/StoreThemeBar";
import StoreThemeColorPanel from "@/app/components/vendorDashboard/vendor/theme/StoreThemeColorPanel";
import StoreThemeColors from "@/app/components/vendorDashboard/vendor/theme/StoreThemeColors";
import StoreThemeOnPage from "@/app/components/vendorDashboard/vendor/theme/StoreThemeOnPage";
import StoreThemeShopfront from "@/app/components/vendorDashboard/vendor/theme/StoreThemeShopfront";
import type { StoreThemePage } from "@/app/helpers/dashboard/getStoreTheme";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import useStoreThemeForm from "@/app/hooks/dashboard/useStoreThemeForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { isArabicStoreName } from "@/app/lib/dashboard/createStoreOptions";
import { storeThemePanelClass, storeThemeTitleClass } from "@/app/lib/dashboard/storeThemeStyles";
import type { Locale } from "@/app/lib/global/locales";

/*
  V12 Store theme (build notes 19): the two choices beside the shopfront, then
  the colors worked out from them and the pieces of the store's page. The
  shopfront comes first because a phone reads one column and keeps it at the
  top while the seller scrolls.
*/
export default function StoreThemeForm({
  locale,
  page,
  scenario,
}: {
  locale: Locale;
  page: StoreThemePage;
  scenario: string;
}) {
  const t = useTranslation("storeTheme");
  const faces = useTranslation("createStore.faces");
  const { arabicSample } = useTranslation("createStore.fields");
  const form = useStoreThemeForm(page, scenario);
  const { store, look, suspended } = form;
  const arabicName = isArabicStoreName(store.name);

  return (
    <>
      <form noValidate onSubmit={form.submit} className="flex min-w-0 flex-col gap-6">
        {suspended ? (
          <p className="flex items-start gap-2.5 text-[0.95rem] font-semibold text-night-ink">
            <Lock className="mt-0.5 size-5 flex-none" aria-hidden="true" focusable="false" />
            <span>{t.readOnly}</span>
          </p>
        ) : (
          <p className="text-[0.95rem] text-dusk-ink">
            {store.status === "active" ? t.whoSees.active : t.whoSees.waiting}
          </p>
        )}
        <div
          style={storeThemeStyle(store.theme)}
          className="flex flex-col gap-6 xl:grid xl:grid-cols-[460px_minmax(0,1fr)]"
        >
          <StoreThemeShopfront store={store} products={page.products} />
          <fieldset
            disabled={suspended || form.busy}
            // The sticky shopfront and the last bar must not cover the field that has the focus.
            className="m-0 flex min-w-0 flex-col gap-6 border-0 p-0 xl:col-start-1 xl:row-start-1 [&_input]:scroll-mb-40 max-md:[&_input]:scroll-mt-64"
          >
            <StoreThemeColorPanel form={form} />
            <div className={`${storeThemePanelClass} flex-1`}>
              <VendorTypefaceCards
                name={store.name}
                face={look.face}
                onChange={form.changeFace}
                legend={<h2 className={storeThemeTitleClass}>{t.typeface.title}</h2>}
                labels={faces}
                arabicSample={locale === "ar" && !arabicName ? arabicSample : null}
                note={arabicName ? t.typeface.arabicName : null}
                idPrefix="theme"
              />
            </div>
          </fieldset>
          <StoreThemeColors theme={store.theme} />
          <StoreThemeOnPage locale={locale} page={page} store={store} />
        </div>
        <StoreThemeBar form={form} />
      </form>
      {form.unsavedDialog}
    </>
  );
}
