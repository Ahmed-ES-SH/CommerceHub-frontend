import FreshVisit from "@/app/components/global/FreshVisit";
import StoreThemeFailure from "@/app/components/vendorDashboard/vendor/theme/StoreThemeFailure";
import StoreThemeForm from "@/app/components/vendorDashboard/vendor/theme/StoreThemeForm";
import StoreThemeHeading from "@/app/components/vendorDashboard/vendor/theme/StoreThemeHeading";
import { getStoreTheme } from "@/app/helpers/dashboard/getStoreTheme";
import { requireStoreOwner } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type StoreThemeSearchParams = Promise<Record<string, string | string[] | undefined>>;

/*
  The seller's Store theme (build notes 19). The state switch (?mock=) picks
  the sample state. A failed load never shows a form that could be saved over
  the real look.
*/
export default async function StoreThemeScreen({
  locale,
  searchParams,
}: {
  locale: Locale;
  searchParams: StoreThemeSearchParams;
}) {
  await requireStoreOwner(locale);
  const scenario = getMockScenario(await searchParams);
  const outcome = await getStoreTheme(scenario);

  return (
    <>
      <StoreThemeHeading locale={locale} />
      {outcome.ok ? (
        <FreshVisit>
          <StoreThemeForm locale={locale} page={outcome.page} scenario={scenario} />
        </FreshVisit>
      ) : (
        <StoreThemeFailure />
      )}
    </>
  );
}
