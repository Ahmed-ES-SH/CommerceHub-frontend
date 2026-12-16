import AccountMenu from "@/app/components/global/AccountMenu";
import LanguageSwitcher from "@/app/components/global/LanguageSwitcher";
import VendorViewStoreLink from "@/app/components/vendorDashboard/shared/VendorViewStoreLink";
import type { VendorStore } from "@/app/lib/dashboard/vendorStore";
import type { Locale } from "@/app/lib/global/locales";

/*
  The other end of the top bar: the storefront link and the language, which
  the small top bar has no room for and the mobile panel carries instead, and
  the account menu, which stays at every size.
*/
export default function VendorTopBarActions({
  locale,
  store,
}: {
  locale: Locale;
  store: VendorStore;
}) {
  return (
    <>
      <div className="hidden items-center gap-6 lg:flex">
        <VendorViewStoreLink locale={locale} store={store} />
        <LanguageSwitcher />
      </div>
      <AccountMenu compact />
    </>
  );
}
