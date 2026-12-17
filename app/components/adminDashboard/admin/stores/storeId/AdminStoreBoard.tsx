"use client";

import { useEffect, useRef } from "react";
import AdminStoreAsked from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreAsked";
import AdminStoreBalancePanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreBalancePanel";
import AdminStoreDecisionPanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreDecisionPanel";
import AdminStoreDialog from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreDialog";
import AdminStoreDangerZone from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreDangerZone";
import AdminStoreFront from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreFront";
import AdminStoreHeading from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreHeading";
import AdminStoreHistoryPanel from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreHistoryPanel";
import AdminStoreSays from "@/app/components/adminDashboard/admin/stores/storeId/AdminStoreSays";
import { useAdminStoreStatus } from "@/app/hooks/dashboard/useAdminStoreStatus";
import type { AdminStoreDetails } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  The store page. On a phone "What you asked for" comes first, then the
  shopfront, details, decision, balance and history. On wide screens the
  shopfront and details fill the start column and the rest the end column.
*/
export default function AdminStoreBoard({
  locale,
  store: serverStore,
  scenario,
  ownerHidden,
}: {
  locale: Locale;
  store: AdminStoreDetails;
  scenario: string;
  ownerHidden: boolean;
}) {
  const { store, question, open, busy, failed, ask, close, decide } = useAdminStoreStatus(serverStore);
  const headingTitle = useRef<HTMLSpanElement>(null);
  const shownStatus = useRef(store.status);
  const isWaiting = store.status === "pending";
  const askedFor = isWaiting ? store.status_history.find((entry) => entry.action === "rejected") : undefined;

  // The button that opened the dialog is gone after a decision, so focus goes to the new heading.
  useEffect(() => {
    if (shownStatus.current === store.status) return;
    shownStatus.current = store.status;
    headingTitle.current?.focus();
  }, [store.status]);

  return (
    <>
      <AdminStoreHeading locale={locale} store={store} scenario={scenario} titleRef={headingTitle} />
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-6">
          <AdminStoreFront store={store} />
          <AdminStoreSays locale={locale} store={store} scenario={scenario} ownerHidden={ownerHidden} askedFor={askedFor} />
        </div>
        <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-6">
          {askedFor && <AdminStoreAsked locale={locale} rejection={askedFor} />}
          <AdminStoreDecisionPanel locale={locale} store={store} onAsk={ask} />
          <AdminStoreBalancePanel locale={locale} store={store} scenario={scenario} />
          <AdminStoreHistoryPanel locale={locale} store={store} />
        </div>
      </div>
      {store.status === "active" && <AdminStoreDangerZone store={store} onAsk={ask} />}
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
