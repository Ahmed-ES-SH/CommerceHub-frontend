"use client";

import { useState } from "react";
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
  // Kept outside FreshVisit: a new address stays unconfirmed when the forms start again.
  const [changedEmail, setChangedEmail] = useState<string | null>(null);

  if (profile.kind !== "ready") return <AccountPanelsPlaceholder />;

  // The page outlives a sign-out, so the next person must not see this address.
  const isOthersEmail = profile.signedIn && changedEmail !== profile.me.email;

  return (
    <FreshVisit>
      <AccountForms
        locale={locale}
        data={data}
        me={profile.me}
        signedIn={profile.signedIn}
        scenario={scenario}
        changedEmail={isOthersEmail ? null : changedEmail}
        onEmailChanged={setChangedEmail}
      />
    </FreshVisit>
  );
}
