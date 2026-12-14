"use client";

import FreshVisit from "@/app/components/global/FreshVisit";
import AccountForms from "@/app/components/userDashboard/account/AccountForms";
import AccountPanelsPlaceholder from "@/app/components/userDashboard/account/AccountPanelsPlaceholder";
import { useAccountProfile } from "@/app/hooks/dashboard/useAccountProfile";
import type { AccountPageData } from "@/app/lib/dashboard/accountTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  Waits for the session, sends a visitor who is not signed in to sign in
  (and back here afterwards), and otherwise shows the panels. Until the
  session is known nothing about the person is guessed.
*/
export default function AccountPanels({ locale, data }: { locale: Locale; data: AccountPageData }) {
  const { profile, scenario } = useAccountProfile(locale, data);

  if (profile.kind !== "ready") return <AccountPanelsPlaceholder />;

  return (
    <FreshVisit>
      <AccountForms
        locale={locale}
        data={data}
        me={profile.me}
        signedIn={profile.signedIn}
        scenario={scenario}
      />
    </FreshVisit>
  );
}
