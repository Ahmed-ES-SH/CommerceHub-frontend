"use client";

import { useEffect, useRef } from "react";
import AdminStoreAsked from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreAsked";
import AdminStoreBalancePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreBalancePanel";
import AdminStoreDecisionPanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreDecisionPanel";
import AdminStoreDialog from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreDialog";
import AdminStoreFront from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreFront";
import AdminStoreHeading from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreHeading";
import AdminStoreHistoryPanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreHistoryPanel";
import AdminStoreSays from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreSays";
import { useAdminStoreStatus } from "@/app/hooks/dashboard/useAdminStoreStatus";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The store page (build notes 11). Everything follows the status, so one
  decision changes the badge, the shopfront, the panels and the history
  together. On a phone "What you asked for" comes before the shopfront.
*/
export default function AdminStoreBoard({
  locale,
  store: serverStore,
  scenario,
}: {
  locale: Locale;
  store: AdminStoreDetails;
  scenario: string;
}) {
  const { store, question, open, busy, failed, ask, close, decide } = useAdminStoreStatus(serverStore);
  const decisionTitle = useRef<HTMLHeadingElement>(null);
  const shownStatus = useRef(store.status);
  const isWaiting = store.status === "pending";
  const askedFor = isWaiting ? store.status_history.find((entry) => entry.action === "rejected") : undefined;

  // The button that opened the dialog is gone after a decision, so focus goes to the new status.
  useEffect(() => {
    if (shownStatus.current === store.status) return;
    shownStatus.current = store.status;
    decisionTitle.current?.focus();
  }, [store.status]);

  return (
    <>
      <AdminStoreHeading locale={locale} store={store} scenario={scenario} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-6">
        <AdminStoreFront store={store} />
        <AdminStoreDecisionPanel locale={locale} store={store} titleRef={decisionTitle} onAsk={ask} />
        {askedFor && <AdminStoreAsked locale={locale} rejection={askedFor} />}
        <AdminStoreSays store={store} besideAsked={askedFor !== undefined} />
        <AdminStoreHistoryPanel locale={locale} store={store} />
        <AdminStoreBalancePanel locale={locale} store={store} scenario={scenario} />
      </div>
      {/* Room for the two buttons that stay at the bottom of a phone. */}
      {isWaiting && <div aria-hidden="true" className="h-16 md:hidden" />}
      {question && (
        <AdminStoreDialog
          key={question.id}
          store={store}
          action={question.action}
          open={open}
          busy={busy}
          failed={failed}
          onClose={close}
          onDecide={decide}
        />
      )}
    </>
  );
}
