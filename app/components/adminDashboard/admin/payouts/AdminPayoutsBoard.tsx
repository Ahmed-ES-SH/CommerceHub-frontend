"use client";

import { useState } from "react";
import AdminPayoutDialog from "@/app/components/adminDashboard/admin/payouts/AdminPayoutDialog";
import AdminPayoutForm from "@/app/components/adminDashboard/admin/payouts/AdminPayoutForm";
import AdminPayoutsBalances from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalances";
import AdminPayoutsRecorded from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecorded";
import AdminPayoutsTotals from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsTotals";
import PillButton from "@/app/components/global/PillButton";
import type { AdminPayoutsAnswer } from "@/app/helpers/dashboard/getAdminPayouts";
import { useAdminPayoutForm } from "@/app/hooks/dashboard/useAdminPayoutForm";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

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
  const t = useTranslation("payouts");
  const payout = useAdminPayoutForm(locale, answer);
  const { ledger, chosen, question } = payout;
  const [formOpen, setFormOpen] = useState(false);

  function pickStore(storeId: string) {
    setFormOpen(true);
    payout.startOver(storeId);
  }

  return (
    <div className="flex flex-col gap-6">
      <AdminPayoutsTotals locale={locale} totals={ledger.totals} />
      <div className="md:hidden">
        <PillButton
          variant={formOpen ? "line" : "accent"}
          aria-expanded={formOpen}
          aria-controls="payouts-form"
          className="w-full"
          onClick={() => setFormOpen((open) => !open)}
        >
          {formOpen ? t.form.closeForm : t.form.record}
        </PillButton>
      </div>
      <div id="payouts-form" className={cn(!formOpen && "hidden md:block")}>
        <AdminPayoutForm locale={locale} payout={payout} />
      </div>
      <AdminPayoutsBalances
        locale={locale}
        balances={ledger.balances}
        chosenStoreId={chosen?.store.id ?? null}
        scenario={scenario}
        onPick={pickStore}
      />
      <AdminPayoutsRecorded
        locale={locale}
        answer={answer}
        recorded={ledger.recorded}
        stores={ledger.balances.map((balance) => balance.store)}
        scenario={scenario}
      />
      {question.draft && <AdminPayoutDialog locale={locale} question={question} draft={question.draft} />}
    </div>
  );
}
