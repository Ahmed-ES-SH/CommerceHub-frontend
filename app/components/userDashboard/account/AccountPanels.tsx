"use client";

import FreshVisit from "@/app/components/global/FreshVisit";
import AccountForms from "@/app/components/userDashboard/account/AccountForms";
import AccountPanelsPlaceholder from "@/app/components/userDashboard/account/AccountPanelsPlaceholder";
import { useSession } from "@/app/hooks/global/useSession";
import type { AccountPageData } from "@/app/lib/dashboard/accountTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  Waits for the session, then shows the panels. Until the session is known
  nothing about the person is guessed.
*/
export default function AccountPanels({ locale, data }: { locale: Locale; data: AccountPageData }) {
  const session = useSession();

  if (session.status !== "signedIn") return <AccountPanelsPlaceholder />;

  return (
    <FreshVisit>
      <AccountForms locale={locale} data={data} me={session.me} />
    </FreshVisit>
  );
}
