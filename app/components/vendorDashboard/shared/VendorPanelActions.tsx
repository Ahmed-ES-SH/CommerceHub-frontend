import LanguageSwitcher from "@/app/components/global/LanguageSwitcher";
import VendorViewStoreLink from "@/app/components/vendorDashboard/shared/VendorViewStoreLink";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";
import type { Locale } from "@/app/lib/global/locales";

/*
  The foot of the mobile panel: the storefront link and the language switch,
  which the small top bar has no room for (build notes 04).
*/
export default function VendorPanelActions({
  locale,
  store,
}: {
  locale: Locale;
  store: VendorStore;
}) {
  return (
    <div className="flex flex-col items-start gap-4 border-t border-canvas-white/15 pt-4 text-canvas-white">
      <VendorViewStoreLink locale={locale} store={store} />
      <LanguageSwitcher />
    </div>
  );
}
