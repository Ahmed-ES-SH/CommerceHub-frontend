import AdminPayoutNote from "@/app/components/adminDashboard/admin/payouts/AdminPayoutNote";
import AdminPayoutReference from "@/app/components/adminDashboard/admin/payouts/AdminPayoutReference";
import type { AdminPayoutsRecordedRowsProps } from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecordedTable";
import AdminPayoutStoreLink from "@/app/components/adminDashboard/admin/payouts/AdminPayoutStoreLink";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The payouts as blocks, for narrow panels: store and amount, then date and reference, with the note below. */
export default function AdminPayoutsRecordedList({ locale, payouts, scenario }: AdminPayoutsRecordedRowsProps) {
  const t = useTranslation("payouts.list");

  return (
    <ul
      aria-labelledby="payouts-recorded-title"
      className="divide-y divide-kerb-line border-t border-kerb-line text-night-ink @[56rem]:hidden"
    >
      {payouts.map((payout) => (
        <li key={payout.id} className="flex flex-col gap-2 py-4">
          <div className="flex items-center justify-between gap-4">
            <AdminPayoutStoreLink locale={locale} store={payout.store} scenario={scenario} />
            <span className="tnum flex-none font-bold">
              <Money cents={payout.amount_cents} locale={locale} />
            </span>
          </div>
          <p className="flex flex-wrap items-baseline gap-x-4 text-[0.92rem] text-dusk-ink">
            <LocalTime iso={payout.created_at} locale={locale} kind="date" />
            <AdminPayoutReference reference={payout.reference} />
          </p>
          <div className="text-[0.95rem]">
            <AdminPayoutNote note={payout.note} />
          </div>
          <p className="text-[0.92rem] text-dusk-ink">
            {t.recordedBy}: {payout.recorded_by ? <bdi>{payout.recorded_by}</bdi> : t.formerAdmin}
          </p>
        </li>
      ))}
    </ul>
  );
}
