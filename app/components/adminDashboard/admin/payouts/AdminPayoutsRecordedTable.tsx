import AdminPayoutNote from "@/app/components/adminDashboard/admin/payouts/AdminPayoutNote";
import AdminPayoutReference from "@/app/components/adminDashboard/admin/payouts/AdminPayoutReference";
import AdminPayoutStoreLink from "@/app/components/adminDashboard/admin/payouts/AdminPayoutStoreLink";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutRow } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";

export type AdminPayoutsRecordedRowsProps = {
  locale: Locale;
  payouts: AdminPayoutRow[];
};

const head = "px-2 py-2.5 text-start text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";
const cell = "px-2 py-2.5 text-start text-[0.92rem]";

/* The payouts as a table, for wide frames. Narrow ones read the same rows as rows of details. */
export default function AdminPayoutsRecordedTable({ locale, payouts }: AdminPayoutsRecordedRowsProps) {
  const t = useTranslation("payouts.list");

  return (
    <div className="hidden @[48rem]:block">
      <table className="w-full border-collapse text-start text-night-ink">
        <caption className="sr-only">{t.title}</caption>
        <thead>
          <tr className="border-b border-kerb-line">
            <th scope="col" className={cn(head, "ps-0")}>{t.date}</th>
            <th scope="col" className={head}>{t.store}</th>
            <th scope="col" className={head}>{t.reference}</th>
            <th scope="col" className={head}>{t.note}</th>
            <th scope="col" className={head}>{t.recordedBy}</th>
            <th scope="col" className={cn(head, "pe-0 text-end")}>{t.amount}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {payouts.map((payout) => (
            <tr key={payout.id} className="h-[60px]">
              <td className={cn(cell, "ps-0 whitespace-nowrap")}>
                <LocalTime iso={payout.created_at} locale={locale} kind="date" />
              </td>
              <td className={cell}>
                <AdminPayoutStoreLink locale={locale} store={payout.store} size={32} />
              </td>
              <td className={cn(cell, "min-w-24")}>
                <AdminPayoutReference reference={payout.reference} isHidden={payout.is_hidden} />
              </td>
              <td className={cn(cell, "min-w-32 text-dusk-ink")}>
                <AdminPayoutNote note={payout.note} isHidden={payout.is_hidden} />
              </td>
              <td className={cell} dir="auto">
                {payout.recorded_by ? <bdi>{payout.recorded_by}</bdi> : t.formerAdmin}
              </td>
              <td className={cn(cell, "tnum pe-0 text-end font-bold whitespace-nowrap")}>
                <Money cents={payout.amount_cents} locale={locale} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
