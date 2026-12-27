import AdminPayoutNote from "@/app/components/adminDashboard/admin/payouts/AdminPayoutNote";
import AdminPayoutReference from "@/app/components/adminDashboard/admin/payouts/AdminPayoutReference";
import type { AdminPayoutsRecordedRowsProps } from "@/app/components/adminDashboard/admin/payouts/AdminPayoutsRecordedTable";
import AdminPayoutStoreLink from "@/app/components/adminDashboard/admin/payouts/AdminPayoutStoreLink";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import { useTranslation } from "@/app/hooks/global/useTranslations";

/* The payouts as phone rows: store and amount, then date and reference, with the note and recorder below. */
export default function AdminPayoutsRecordedList({ locale, payouts }: AdminPayoutsRecordedRowsProps) {
  const t = useTranslation("payouts.list");

  return (
    <ul aria-labelledby="payouts-recorded-title" className="divide-y divide-kerb-line text-night-ink @[48rem]:hidden">
      {payouts.map((payout) => (
        <li key={payout.id} className="flex flex-col gap-2 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <AdminPayoutStoreLink locale={locale} store={payout.store} />
            <span className="tnum flex-none text-[0.95rem] font-bold">
              <Money cents={payout.amount_cents} locale={locale} />
            </span>
          </div>
          <p className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-[0.9rem] text-dusk-ink">
            <LocalTime iso={payout.created_at} locale={locale} kind="date" />
            <AdminPayoutReference reference={payout.reference} isHidden={payout.is_hidden} />
          </p>
          <div className="text-[0.92rem]">
            <AdminPayoutNote note={payout.note} isHidden={payout.is_hidden} />
          </div>
          <p className="text-[0.9rem] text-dusk-ink">
            {t.recordedBy}: <span dir="auto">{payout.recorded_by ? <bdi>{payout.recorded_by}</bdi> : t.formerAdmin}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
