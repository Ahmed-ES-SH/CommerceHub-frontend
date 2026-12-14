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
  scenario: string;
};

const head = "px-3 py-2 text-start text-[0.88rem] font-semibold whitespace-nowrap text-dusk-ink";
const cell = "px-3 py-2.5 text-[0.95rem]";

/* The payouts as a table, for wide panels. Narrow ones read the same rows as blocks. */
export default function AdminPayoutsRecordedTable({ locale, payouts, scenario }: AdminPayoutsRecordedRowsProps) {
  const t = useTranslation("payouts.list");

  return (
    <div className="hidden @[56rem]:block">
      <table className="w-full border-collapse text-start text-night-ink">
        <caption className="sr-only">{t.title}</caption>
        <thead>
          <tr className="h-11 bg-pavement">
            <th scope="col" className={cn(head, "rounded-s-lg ps-4")}>{t.date}</th>
            <th scope="col" className={head}>{t.store}</th>
            <th scope="col" className={head}>{t.reference}</th>
            <th scope="col" className={head}>{t.note}</th>
            <th scope="col" className={head}>{t.recordedBy}</th>
            <th scope="col" className={cn(head, "rounded-e-lg pe-4 text-end")}>{t.amount}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-kerb-line">
          {payouts.map((payout) => (
            <tr key={payout.id} className="h-16">
              <td className={cn(cell, "ps-4 whitespace-nowrap")}>
                <LocalTime iso={payout.created_at} locale={locale} kind="date" />
              </td>
              <td className={cell}>
                <AdminPayoutStoreLink locale={locale} store={payout.store} scenario={scenario} />
              </td>
              <td className={cn(cell, "min-w-28")}>
                <AdminPayoutReference reference={payout.reference} />
              </td>
              <td className={cn(cell, "min-w-48 text-dusk-ink")}>
                <AdminPayoutNote note={payout.note} />
              </td>
              <td className={cell}>{payout.recorded_by ? <bdi>{payout.recorded_by}</bdi> : t.formerAdmin}</td>
              <td className={cn(cell, "tnum pe-4 text-end font-bold whitespace-nowrap")}>
                <Money cents={payout.amount_cents} locale={locale} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
