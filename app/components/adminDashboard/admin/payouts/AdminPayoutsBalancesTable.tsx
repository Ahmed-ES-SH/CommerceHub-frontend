import AdminPayoutAction from "@/app/components/adminDashboard/admin/payouts/AdminPayoutAction";
import type { AdminPayoutsBalancesProps } from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsBalances";
import AdminPayoutStoreLink from "@/app/components/adminDashboard/admin/payouts/AdminPayoutStoreLink";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";

const head = "px-3 py-3 text-start text-[0.84rem] font-semibold whitespace-nowrap text-ink-mist";
const money = "tnum px-3 py-2 text-end whitespace-nowrap";

/* The balances as a ledger: a Night Ink header band, then one row per store on hairlines. */
export default function AdminPayoutsBalancesTable({
  locale,
  balances,
  chosenStoreId,
  scenario,
  onPick,
}: AdminPayoutsBalancesProps) {
  const t = useTranslation("payouts.balances");

  return (
    <div className="hidden overflow-x-auto @[48rem]:block">
      <table className="w-full min-w-[44rem] border-collapse text-start text-night-ink">
        <caption className="sr-only">{t.title}</caption>
        <thead>
          <tr className="h-11 bg-night-ink">
            <th scope="col" className={cn(head, "ps-4 sm:ps-5")}>{t.store}</th>
            <th scope="col" className={cn(head, "text-end")}>{t.available}</th>
            <th scope="col" className={cn(head, "text-end")}>{t.pending}</th>
            <th scope="col" className={cn(head, "text-end")}>{t.paidOut}</th>
            <th scope="col" className={head}>{t.lastPayout}</th>
            <th scope="col" className={cn(head, "pe-4 text-end sm:pe-5")}>{t.action}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {balances.map((balance) => {
            const { store, available_cents: available } = balance;
            const isChosen = store.id === chosenStoreId;
            return (
              <tr
                key={store.id}
                className={cn(
                  "h-[76px] transition-colors duration-150 hover:bg-pavement/60",
                  isChosen && "bg-awning-mist/50",
                )}
              >
                <td className="relative py-2.5 ps-4 pe-3 sm:ps-5">
                  {isChosen && (
                    <span aria-hidden="true" className="absolute inset-y-0 start-0 w-1 bg-awning-cobalt" />
                  )}
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <AdminPayoutStoreLink locale={locale} store={store} scenario={scenario} size={44} />
                    {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
                  </div>
                </td>
                <td
                  className={cn(
                    money,
                    "font-heading text-[1.1rem] leading-none font-extrabold [font-stretch:115%]",
                    available < 0 && "text-error-brick",
                  )}
                >
                  <Money cents={available} locale={locale} />
                </td>
                <td className={cn(money, "text-[0.92rem]")}>
                  <Money cents={balance.pending_cents} locale={locale} />
                </td>
                <td className={cn(money, "text-[0.92rem]")}>
                  <Money cents={balance.paid_out_cents} locale={locale} />
                </td>
                <td className="px-3 py-2 text-[0.88rem] whitespace-nowrap text-dusk-ink">
                  {balance.last_payout_at ? (
                    <LocalTime iso={balance.last_payout_at} locale={locale} kind="date" />
                  ) : (
                    t.noPayout
                  )}
                </td>
                <td className="py-2 ps-3 pe-4 text-end sm:pe-5">
                  <AdminPayoutAction locale={locale} balance={balance} onPick={onPick} />
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
