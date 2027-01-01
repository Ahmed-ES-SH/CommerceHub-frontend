import { redirect } from "next/navigation";
import FreshVisit from "@/app/components/global/FreshVisit";
import VendorSettingsFailure from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsFailure";
import VendorSettingsForm from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsForm";
import VendorSettingsHeading from "@/app/components/vendorDashboard/vendor/settings/VendorSettingsHeading";
import { getSellerStoreWithHistory } from "@/app/helpers/dashboard/getSellerStore";
import { redirectToSignIn, requireStoreOwner } from "@/app/helpers/global/currentUser";
import { firstValue } from "@/app/helpers/global/firstValue";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

export type VendorSettingsSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's Store settings (build notes 8), from the real store and its
  history. A failed load shows its own panel under the title, never a form with
  empty fields that could be saved over the real store.
*/
export default async function VendorSettingsScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: VendorSettingsSearchParams;
}) {
  const me = await requireStoreOwner(locale);
  const result = await getSellerStoreWithHistory(locale);
  if (result.kind === "signedOut") return redirectToSignIn(locale);
  // Deleted since the sign-in data above was read.
  if (result.kind === "noStore") redirect(routes.vendor.createStore(locale));

  if (result.kind === "unavailable") {
    const { name, slug } = me.store;
    return (
      <>
        <VendorSettingsHeading locale={locale} storeName={name} active={false} slug={slug} />
        <VendorSettingsFailure />
      </>
    );
  }

  const { store, history } = result;
  // Create store sends `logo=failed` when the store went without its logo.
  const logoFailed = firstValue((await searchParams).logo) === "failed" && !store.logo;
  return (
    <>
      <VendorSettingsHeading
        locale={locale}
        storeName={store.name}
        active={store.status === "active"}
        slug={store.slug}
      />
      <FreshVisit>
        <VendorSettingsForm
          // Another store, opened from another tab, starts with a form of its own.
          key={store.id}
          store={store}
          history={history}
          isDemo={me.is_demo}
          demoSeller={me.demo_role === "vendor"}
          logoFailed={logoFailed}
        />
      </FreshVisit>
    </>
  );
}
