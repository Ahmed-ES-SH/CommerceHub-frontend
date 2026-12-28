import { redirect } from "next/navigation";
import FreshVisit from "@/app/components/global/FreshVisit";
import StoreThemeFailure from "@/app/components/vendorDashboard/vendor/theme/StoreThemeFailure";
import StoreThemeForm from "@/app/components/vendorDashboard/vendor/theme/StoreThemeForm";
import StoreThemeHeading from "@/app/components/vendorDashboard/vendor/theme/StoreThemeHeading";
import { getStoreTheme } from "@/app/helpers/dashboard/getStoreTheme";
import { redirectToSignIn, requireStoreOwner } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  The seller's Store theme (build notes 19). A failed load never shows a form
  that could be saved over the real look.
*/
export default async function StoreThemeScreen({ locale }: { locale: Locale }) {
  await requireStoreOwner(locale);
  const result = await getStoreTheme(locale);
  if (result.kind === "signedOut") return redirectToSignIn(locale);
  // Deleted since the sign-in data above was read.
  if (result.kind === "noStore") redirect(routes.vendor.createStore(locale));

  return (
    <>
      <StoreThemeHeading locale={locale} />
      {result.kind === "ok" ? (
        <FreshVisit>
          {/* Another store, opened from another tab, starts with a form of its own. */}
          <StoreThemeForm key={result.page.storeId} locale={locale} page={result.page} />
        </FreshVisit>
      ) : (
        <StoreThemeFailure />
      )}
    </>
  );
}
