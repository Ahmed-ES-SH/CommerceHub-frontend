import FreshVisit from "@/app/components/global/FreshVisit";
import VendorSettingsFailure from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsFailure";
import VendorSettingsForm from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsForm";
import VendorSettingsHeading from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsHeading";
import { getVendorStoreSettings } from "@/app/helpers/dashboard/getVendorStoreSettings";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type VendorSettingsSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's Store settings (build notes 8). The state switch (?mock=)
  picks the sample state. A failed load shows its own panel under the title,
  never a form with empty fields that could be saved over the real store.
*/
export default async function VendorSettingsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorSettingsSearchParams;
}) {
  await requireStoreOwner(locale);
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const store = getVendorStore(params);
  const outcome = await getVendorStoreSettings(scenario);

  if (!outcome.ok) {
    return (
      <>
        <VendorSettingsHeading locale={locale} storeName={store.name} active={false} slug={store.slug} />
        <VendorSettingsFailure />
      </>
    );
  }

  const { settings } = outcome;
  return (
    <>
      <VendorSettingsHeading
        locale={locale}
        storeName={settings.name}
        active={settings.status === "active"}
        slug={settings.slug}
      />
      <FreshVisit>
        <VendorSettingsForm settings={settings} scenario={scenario} />
      </FreshVisit>
    </>
  );
}
