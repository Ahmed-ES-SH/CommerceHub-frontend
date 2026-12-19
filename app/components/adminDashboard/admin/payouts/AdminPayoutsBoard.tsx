"use client";

import { useEffect, useState } from "react";
import AdminPayoutDialog from "@/app/components/adminDashboard/admin/payouts/AdminPayoutDialog";
import AdminPayoutForm from "@/app/components/adminDashboard/admin/payouts/AdminPayoutForm";
import AdminPayoutsBalances from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalances";
import AdminPayoutsRecorded from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecorded";
import AdminPayoutsTotals from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsTotals";
import type { AdminPayoutsAnswer } from "@/app/helpers/dashboard/getAdminPayouts";
import { useAdminPayoutForm } from "@/app/hooks/dashboard/useAdminPayoutForm";
import type { Locale } from "@/app/lib/global/locales";

/* Everything below the strip. One payout changes the form, the totals, the balances and the list together. */
export default function AdminPayoutsBoard({
  locale,
  answer,
  scenario,
}: {
  locale: Locale;
  answer: AdminPayoutsAnswer;
  scenario: string;
}) {
  const payout = useAdminPayoutForm(locale, answer);
  const { ledger, chosen, question } = payout;
  const [formOpen, setFormOpen] = useState(false);
  const recordedCount = ledger.recorded.length;

  // A recorded payout closes the form; the books already show it below.
  useEffect(() => {
    if (recordedCount > 0) setFormOpen(false);
  }, [recordedCount]);

  function pickStore(storeId: string) {
    setFormOpen(true);
    payout.startOver(storeId);
  }

  return (
    <div className="flex flex-col gap-6">
      <AdminPayoutsTotals locale={locale} totals={ledger.totals} />
      <AdminPayoutsBalances
        locale={locale}
        balances={ledger.balances}
        chosenStoreId={formOpen ? chosen?.store.id ?? null : null}
        scenario={scenario}
        onPick={pickStore}
        onRecord={() => setFormOpen(true)}
      />
      <AdminPayoutsRecorded
        locale={locale}
        answer={answer}
        recorded={ledger.recorded}
        stores={ledger.balances.map((balance) => balance.store)}
        scenario={scenario}
      />
      <AdminPayoutForm locale={locale} payout={payout} open={formOpen} onOpenChange={setFormOpen} />
      {question.draft && <AdminPayoutDialog locale={locale} question={question} draft={question.draft} />}
    </div>
  );
}
