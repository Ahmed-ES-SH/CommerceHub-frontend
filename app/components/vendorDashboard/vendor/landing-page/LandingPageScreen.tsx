import { redirect } from "next/navigation";
import FreshVisit from "@/app/components/global/FreshVisit";
import LandingPageBuilder from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageBuilder";
import LandingPageFailure from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageFailure";
import LandingPageHeading from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageHeading";
import { getLandingPage } from "@/app/helpers/dashboard/getLandingPage";
import { redirectToSignIn, requireStoreOwner } from "@/app/helpers/global/currentUser";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/* The seller's landing page (build notes 19). */
export default async function LandingPageScreen({ locale }: { locale: Locale }) {
  const me = await requireStoreOwner(locale);
  const result = await getLandingPage(locale);
  if (result.kind === "signedOut") return redirectToSignIn(locale);
  // Deleted since the sign-in data above was read.
  if (result.kind === "noStore") redirect(routes.vendor.createStore(locale));

  if (result.kind === "unavailable") {
    return (
      <>
        <LandingPageHeading locale={locale} slug={me.store.slug} published={false} storeOpen={false} />
        <LandingPageFailure />
      </>
    );
  }

  const { page, pageData } = result;
  return (
    <>
      <LandingPageHeading
        locale={locale}
        slug={page.store.slug}
        published={page.published !== null}
        storeOpen={page.store.status === "active"}
      />
      <FreshVisit>
        <LandingPageBuilder
          // Another store, opened from another tab, starts with a builder of its own.
          key={page.storeId}
          locale={locale}
          page={page}
          pageData={pageData}
          status={page.store.status}
        />
      </FreshVisit>
    </>
  );
}
