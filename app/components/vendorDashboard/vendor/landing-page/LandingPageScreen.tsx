import FreshVisit from "@/app/components/global/FreshVisit";
import LandingPageBuilder from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageBuilder";
import LandingPageFailure from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageFailure";
import LandingPageHeading from "@/app/components/vendorDashboard/vendor/landing-page/LandingPageHeading";
import { getLandingPage } from "@/app/helpers/dashboard/getLandingPage";
import { getVendorStore } from "@/app/helpers/dashboard/getVendorStore";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type LandingPageSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's landing page (build notes 19). The state switch (?mock=) picks
  the sample state. The store's status comes from the frame's own store, so a
  suspended store shows the same reason everywhere.
*/
export default async function LandingPageScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: LandingPageSearchParams;
}) {
  await requireStoreOwner(locale);
  const params = await searchParams;
  const scenario = getMockScenario(params);
  const store = getVendorStore(params);
  const outcome = await getLandingPage(scenario);

  if (!outcome.ok) {
    return (
      <>
        <LandingPageHeading locale={locale} slug={store.slug} published={false} storeOpen={false} />
        <LandingPageFailure />
      </>
    );
  }

  return (
    <>
      <LandingPageHeading
        locale={locale}
        slug={outcome.page.store.slug}
        published={outcome.page.published !== null}
        storeOpen={outcome.page.store.status === "active"}
      />
      <FreshVisit>
        <LandingPageBuilder
          locale={locale}
          page={outcome.page}
          pageData={outcome.pageData}
          status={store.status}
        />
      </FreshVisit>
    </>
  );
}
