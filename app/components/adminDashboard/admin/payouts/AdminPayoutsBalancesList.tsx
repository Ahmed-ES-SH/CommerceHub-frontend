import type { ReactNode } from "react";
import AdminPayoutAction from "@/app/components/adminDashboard/admin/payouts/AdminPayoutAction";
import type { AdminPayoutsBalancesProps } from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalances";
import AdminPayoutStoreLink from "@/app/components/adminDashboard/admin/payouts/AdminPayoutStoreLink";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

/* The stores as blocks, for narrow panels: the name, the amounts with their labels, then the button or the reason. */
export default function AdminPayoutsBalancesList({
  locale,
  balances,
  chosenStoreId,
  scenario,
  onPick,
}: AdminPayoutsBalancesProps) {
  const t = useTranslation("payouts.balances");

  return (
    <ul
      aria-labelledby="payouts-balances-title"
      className="divide-y divide-kerb-line border-t border-kerb-line text-night-ink @[56rem]:hidden"
    >
      {balances.map((balance) => {
        const { store, available_cents: available } = balance;
        return (
          <li key={store.id} className="flex flex-col items-start gap-3 py-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <AdminPayoutStoreLink locale={locale} store={store} scenario={scenario} />
              {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
            </div>
            <dl className="tnum flex w-full flex-wrap gap-x-8 gap-y-3">
              <Fact label={t.available}>
                <Money
                  cents={available}
                  locale={locale}
                  className={cn("font-heading font-extrabold", available < 0 && "text-error-brick")}
                />
              </Fact>
              <Fact label={t.pending}>
                <Money cents={balance.pending_cents} locale={locale} />
              </Fact>
              <Fact label={t.paidOut}>
                <Money cents={balance.paid_out_cents} locale={locale} />
              </Fact>
              <Fact label={t.lastPayout}>
                {balance.last_payout_at ? (
                  <LocalTime iso={balance.last_payout_at} locale={locale} kind="date" />
                ) : (
                  t.noPayout
                )}
              </Fact>
            </dl>
            <AdminPayoutAction
              locale={locale}
              balance={balance}
              isChosen={store.id === chosenStoreId}
              onPick={onPick}
            />
          </li>
        );
      })}
    </ul>
  );
}

function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-[0.84rem] font-semibold text-dusk-ink">{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}
