"use client";

import AccountAddressPanel from "@/app/components/userDashboard/account/AccountAddressPanel";
import AccountDetailsPanel from "@/app/components/userDashboard/account/AccountDetailsPanel";
import AccountHelpPanel from "@/app/components/userDashboard/account/AccountHelpPanel";
import AccountLanguagePanel from "@/app/components/userDashboard/account/AccountLanguagePanel";
import AccountOrdersPanel from "@/app/components/userDashboard/account/AccountOrdersPanel";
import AccountPasswordPanel from "@/app/components/userDashboard/account/AccountPasswordPanel";
import AccountStorePanel from "@/app/components/userDashboard/account/AccountStorePanel";
import AccountStoresSection from "@/app/components/userDashboard/account/AccountStoresSection";
import useAccountDetailsForm from "@/app/hooks/dashboard/useAccountDetailsForm";
import useAccountLanguage from "@/app/hooks/dashboard/useAccountLanguage";
import useAccountPasswordForm from "@/app/hooks/dashboard/useAccountPasswordForm";
import useUnsavedChanges from "@/app/hooks/global/useUnsavedChanges";
import type { AccountPageData } from "@/app/lib/dashboard/accountTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Me } from "@/app/lib/global/mockSession";

type AccountFormsProps = {
  locale: Locale;
  data: AccountPageData;
  me: Me;
  signedIn: boolean;
  scenario: string;
  /** The address changed on this visit to the site, not confirmed yet. */
  changedEmail: string | null;
  onEmailChanged: (email: string) => void;
};

/*
  The panels of Account settings. On a phone they stack in the order of the
  build notes (details, password, language, orders), then addresses, help,
  stores and the store panel; from 1080px the details sit beside the orders,
  the password beside the language, addresses beside help, and the street
  and store sections span the foot.
*/
export default function AccountForms({
  locale,
  data,
  me,
  signedIn,
  scenario,
  changedEmail,
  onEmailChanged,
}: AccountFormsProps) {
  const details = useAccountDetailsForm({
    me,
    signedIn,
    scenario,
    emailConfirmed: data.emailConfirmed,
    changedEmail,
    onEmailChanged,
  });
  const password = useAccountPasswordForm(scenario);
  // Text typed in either form and not saved: leaving the page, or changing
  // the language, asks first.
  const dirty = details.dirty || password.dirty;
  const language = useAccountLanguage(locale, scenario, dirty);
  const { dialog } = useUnsavedChanges(dirty);

  return (
    <div className="grid grid-cols-1 gap-x-6 gap-y-8 lg:grid-cols-6">
      <div className="lg:col-span-4 lg:col-start-1 lg:row-start-1">
        <AccountDetailsPanel details={details} demo={me.is_demo} />
      </div>
      <div className="lg:col-span-3 lg:col-start-1 lg:row-start-2">
        <AccountPasswordPanel password={password} demo={me.is_demo} />
      </div>
      <div className="lg:col-span-3 lg:col-start-4 lg:row-start-2">
        <AccountLanguagePanel language={language} />
      </div>
      <div className="lg:col-span-2 lg:col-start-5 lg:row-start-1">
        <AccountOrdersPanel orders={data.orders} />
      </div>
      <div className="lg:col-span-4 lg:col-start-1 lg:row-start-3">
        <AccountAddressPanel recipientName={me.name} />
      </div>
      <div className="lg:col-span-2 lg:col-start-5 lg:row-start-3">
        <AccountHelpPanel />
      </div>
      <div className="lg:col-span-6 lg:row-start-4">
        <AccountStoresSection stores={data.streetStores} />
      </div>
      <div className="lg:col-span-6 lg:row-start-5">
        <AccountStorePanel store={me.store} storeFronts={data.storeFronts} />
      </div>
      {dialog}
    </div>
  );
}
