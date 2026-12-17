import type { ReactNode } from "react";
import AdminPayoutAction from "@/app/components/adminDashboard/admin/payouts/AdminPayoutAction";
import type { AdminPayoutsBalancesProps } from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalances";
import AdminPayoutStoreLink from "@/app/components/adminDashboard/admin/payouts/AdminPayoutStoreLink";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/* The stores as phone rows: the name, the three amounts in one row, then the last payout and the action. */
export default function AdminPayoutsBalancesList({
  locale,
  balances,
  chosenStoreId,
  scenario,
  onPick,
}: AdminPayoutsBalancesProps) {
  const t = useTranslation("payouts.balances");

  return (
    <ul aria-labelledby="payouts-balances-title" className="divide-y divide-kerb-line text-night-ink @[48rem]:hidden">
      {balances.map((balance) => {
        const { store, available_cents: available } = balance;
        return (
          <li key={store.id} className="flex flex-col items-start gap-2.5 py-3.5">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <AdminPayoutStoreLink locale={locale} store={store} scenario={scenario} />
              {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
            </div>
            <dl className="tnum grid w-full grid-cols-3 gap-x-2 gap-y-1">
              <Fact label={t.available} className={cn(available < 0 && "text-error-brick")}>
                <Money cents={available} locale={locale} />
              </Fact>
              <Fact label={t.pending}>
                <Money cents={balance.pending_cents} locale={locale} />
              </Fact>
              <Fact label={t.paidOut}>
                <Money cents={balance.paid_out_cents} locale={locale} />
              </Fact>
            </dl>
            <div className="flex w-full flex-wrap items-center justify-between gap-x-3 gap-y-2">
              <p className="text-[0.82rem] text-dusk-ink">
                {t.lastPayout}:{" "}
                {balance.last_payout_at ? (
                  <LocalTime iso={balance.last_payout_at} locale={locale} kind="date" />
                ) : (
                  t.noPayout
                )}
              </p>
              <AdminPayoutAction
                locale={locale}
                balance={balance}
                isChosen={store.id === chosenStoreId}
                onPick={onPick}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Fact({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className="min-w-0">
      <dt className="text-[0.78rem] leading-snug font-semibold text-dusk-ink">{label}</dt>
      <dd className={cn("text-[0.92rem] leading-tight font-semibold whitespace-nowrap", className)}>{children}</dd>
    </div>
  );
}
