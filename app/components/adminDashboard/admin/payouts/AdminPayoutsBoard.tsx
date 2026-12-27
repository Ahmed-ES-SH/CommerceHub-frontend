"use client";

import { useLayoutEffect, useState } from "react";
import AdminPayoutDialog from "@/app/components/adminDashboard/admin/payouts/AdminPayoutDialog";
import AdminPayoutForm from "@/app/components/adminDashboard/admin/payouts/AdminPayoutForm";
import AdminPayoutsBalances from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalances";
import AdminPayoutsFailure from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsFailure";
import AdminPayoutsRecorded from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecorded";
import AdminPayoutsTotals from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsTotals";
import { useAdminPayoutForm } from "@/app/hooks/dashboard/useAdminPayoutForm";
import { useFocusRequest } from "@/app/hooks/dashboard/useFocusRequest";
import { PAYOUTS_BALANCES_TITLE_ID } from "@/app/lib/dashboard/adminConstants";
import type { AdminPayoutBalance, AdminPayoutsAnswer } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

const NO_BALANCES: AdminPayoutBalance[] = [];

/* A dialog that has just closed can still hold the focus for a moment, which is as lost as on <body>. */
function focusIfLost(id: string) {
  const held = document.activeElement;
  if (held === document.body || held?.closest("dialog:not([open])")) document.getElementById(id)?.focus();
}

/*
  Everything below the strip. A null `answer` is a failed load. The board stays
  mounted for it, so a payout that is being recorded still gets its answer when
  the page can't be read again.
*/
export default function AdminPayoutsBoard({
  locale,
  answer,
  storeAddress,
}: {
  locale: Locale;
  answer: AdminPayoutsAnswer | null;
  /** The store the page's address names, whether or not one has that web address. */
  storeAddress: string | null;
}) {
  const [formOpen, setFormOpen] = useState(false);
  const rescueFocus = useFocusRequest(focusIfLost);
  const payout = useAdminPayoutForm(locale, answer?.balances ?? NO_BALANCES, {
    open: () => setFormOpen(true),
    close: () => changeFormOpen(false),
  });
  const { chosen, question } = payout;

  // Next.js keeps a page that was left, and the popup must not come back with it.
  useLayoutEffect(() => () => setFormOpen(false), []);

  function changeFormOpen(open: boolean) {
    setFormOpen(open);
    // A store that was paid out loses its button, so the popup has nowhere to give the focus back to.
    if (!open) rescueFocus(PAYOUTS_BALANCES_TITLE_ID);
  }

  function pickStore(storeId: string) {
    setFormOpen(true);
    payout.startOver(storeId);
  }

  if (!answer) return <AdminPayoutsFailure />;

  return (
    <div className="flex flex-col gap-6">
      <AdminPayoutsTotals locale={locale} totals={answer.totals} />
      <AdminPayoutsBalances
        locale={locale}
        balances={answer.balances}
        chosenStoreId={formOpen ? chosen?.store.id ?? null : null}
        onPick={pickStore}
        onRecord={() => setFormOpen(true)}
      />
      <AdminPayoutsRecorded locale={locale} answer={answer} storeAddress={storeAddress} />
      <AdminPayoutForm locale={locale} payout={payout} open={formOpen} onOpenChange={changeFormOpen} />
      {question.draft && <AdminPayoutDialog locale={locale} question={question} draft={question.draft} />}
    </div>
  );
}
