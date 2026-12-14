"use client";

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

  return (
    <>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <AdminPayoutForm locale={locale} payout={payout} />
        <AdminPayoutsTotals locale={locale} totals={ledger.totals} />
      </div>
      <AdminPayoutsBalances
        locale={locale}
        balances={ledger.balances}
        chosenStoreId={chosen?.store.id ?? null}
        scenario={scenario}
        onPick={payout.startOver}
      />
      <AdminPayoutsRecorded
        locale={locale}
        answer={answer}
        recorded={ledger.recorded}
        stores={ledger.balances.map((balance) => balance.store)}
        scenario={scenario}
      />
      {question.draft && <AdminPayoutDialog locale={locale} question={question} draft={question.draft} />}
    </>
  );
}
