import SessionWatch from "@/app/components/global/SessionWatch";
import AccountAwning from "@/app/components/userDashboard/account/AccountAwning";
import AccountFailure from "@/app/components/userDashboard/account/AccountFailure";
import AccountPanels from "@/app/components/userDashboard/account/AccountPanels";
import { getAccountPageData } from "@/app/helpers/dashboard/getAccountPageData";
import { requireSignedIn } from "@/app/helpers/global/currentUser";
import { getMockScenario } from "@/app/helpers/global/getMockScenario";
import type { Locale } from "@/app/lib/global/locales";

export type AccountSearchParams = Promise<Record<string, string | string[] | undefined>>;

type AccountScreenProps = {
  locale: Locale;
  searchParams: AccountSearchParams;
};

/*
  Reads the review switch `?mock=`, loads what the page shows around the
  forms (the order summary), and lays out the awning with either the
  panels or the load error (build notes 17).
*/
export default async function AccountScreen({ locale, searchParams }: AccountScreenProps) {
  const me = await requireSignedIn(locale);
  const scenario = getMockScenario(await searchParams);
  const answer = await getAccountPageData(scenario);

  return (
    <main id="main" className="flex-1">
      <SessionWatch userId={me.id} />
      <AccountAwning locale={locale} />
      <div className="site-wrap pt-12 pb-12">
        {answer.ok ? <AccountPanels locale={locale} data={answer.data} /> : <AccountFailure />}
      </div>
    </main>
  );
}
