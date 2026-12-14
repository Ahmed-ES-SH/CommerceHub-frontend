import AdminPayoutAction from "@/app/components/adminDashboard/admin/payouts/AdminPayoutAction";
import type { AdminPayoutsBalancesProps } from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalances";
import AdminPayoutStoreLink from "@/app/components/adminDashboard/admin/payouts/AdminPayoutStoreLink";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

const head = "px-3 py-2 text-start text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";
const money = "tnum px-3 py-2.5 text-end whitespace-nowrap";

export default function AdminPayoutsBalancesTable({
  locale,
  balances,
  chosenStoreId,
  scenario,
  onPick,
}: AdminPayoutsBalancesProps) {
  const t = useTranslation("payouts.balances");

  return (
    <div className="hidden @[56rem]:block">
      <table className="w-full border-collapse text-start text-night-ink">
        <caption className="sr-only">{t.title}</caption>
        <thead>
          <tr className="h-11 bg-pavement">
            <th scope="col" className={cn(head, "rounded-s-lg ps-4")}>{t.store}</th>
            <th scope="col" className={cn(head, "text-end")}>{t.available}</th>
            <th scope="col" className={cn(head, "text-end")}>{t.pending}</th>
            <th scope="col" className={cn(head, "text-end")}>{t.paidOut}</th>
            <th scope="col" className={head}>{t.lastPayout}</th>
            <th scope="col" className={cn(head, "rounded-e-lg pe-4 text-end")}>{t.action}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {balances.map((balance) => {
            const { store, available_cents: available } = balance;
            const isChosen = store.id === chosenStoreId;
            return (
              <tr key={store.id} className={cn("h-[76px]", isChosen && "bg-pavement")}>
                <td className="py-2.5 ps-4 pe-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <AdminPayoutStoreLink locale={locale} store={store} scenario={scenario} />
                    {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
                  </div>
                </td>
                <td className={cn(money, "font-heading text-[1.15rem] font-extrabold", available < 0 && "text-error-brick")}>
                  <Money cents={available} locale={locale} />
                </td>
                <td className={money}>
                  <Money cents={balance.pending_cents} locale={locale} />
                </td>
                <td className={money}>
                  <Money cents={balance.paid_out_cents} locale={locale} />
                </td>
                <td className="px-3 py-2.5 text-[0.92rem] whitespace-nowrap text-dusk-ink">
                  {balance.last_payout_at ? (
                    <LocalTime iso={balance.last_payout_at} locale={locale} kind="date" />
                  ) : (
                    t.noPayout
                  )}
                </td>
                <td className="py-2.5 ps-3 pe-4 text-end">
                  <AdminPayoutAction locale={locale} balance={balance} isChosen={isChosen} onPick={onPick} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
