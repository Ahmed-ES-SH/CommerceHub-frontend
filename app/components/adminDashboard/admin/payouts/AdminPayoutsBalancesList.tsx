import type { ReactNode } from "react";
import AdminPayoutAction from "@/app/components/adminDashboard/admin/payouts/AdminPayoutAction";
import type { AdminPayoutsBalancesProps } from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalances";
import AdminPayoutStoreLink from "@/app/components/adminDashboard/admin/payouts/AdminPayoutStoreLink";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { PAYOUTS_BALANCES_TITLE_ID } from "@/app/lib/dashboard/adminConstants";
import { cn } from "@/app/lib/global/utils";

/* The stores as phone rows: the name, the amounts in one well (Available above the other two), then the last payout and the action. */
export default function AdminPayoutsBalancesList({
  locale,
  balances,
  chosenStoreId,
  onPick,
}: AdminPayoutsBalancesProps) {
  const t = useTranslation("payouts.balances");

  return (
    <ul aria-labelledby={PAYOUTS_BALANCES_TITLE_ID} className="divide-y divide-kerb-line text-night-ink @[48rem]:hidden">
      {balances.map((balance) => {
        const { store, available_cents: available } = balance;
        const isChosen = store.id === chosenStoreId;
        return (
          <li
            key={store.id}
            className={cn("relative flex flex-col gap-3 p-4", isChosen && "bg-awning-mist/50")}
          >
            {isChosen && (
              <span aria-hidden="true" className="absolute inset-y-0 start-0 w-1 bg-awning-cobalt" />
            )}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              <AdminPayoutStoreLink locale={locale} store={store} />
              {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
            </div>
            <dl className="tnum grid grid-cols-2 gap-3 rounded-[14px] bg-pavement p-3">
              <Fact label={t.available} wrapperClassName="col-span-2" className={cn(available < 0 && "text-error-brick")}>
                <span className="font-heading text-[1.05rem] leading-none font-extrabold [font-stretch:115%]">
                  <Money cents={available} locale={locale} />
                </span>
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
              <AdminPayoutAction locale={locale} balance={balance} onPick={onPick} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function Fact({
  label,
  children,
  className,
  wrapperClassName,
}: {
  label: string;
  children: ReactNode;
  className?: string;
  wrapperClassName?: string;
}) {
  return (
    <div className={cn("min-w-0", wrapperClassName)}>
      <dt className="text-[0.76rem] leading-snug font-semibold text-dusk-ink">{label}</dt>
      <dd className={cn("text-[0.92rem] leading-tight font-semibold whitespace-nowrap", className)}>{children}</dd>
    </div>
  );
}
