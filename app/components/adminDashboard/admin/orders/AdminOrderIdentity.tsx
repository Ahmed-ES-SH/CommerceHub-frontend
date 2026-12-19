import AdminOrderLink from "@/app/components/adminDashboard/shared/AdminOrderLink";
import AdminOrderPhoto from "@/app/components/adminDashboard/shared/AdminOrderPhoto";
import LocalTime from "@/app/components/global/LocalTime";
import type { AdminOrderRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* An order's photo, number and date, the same at the head of a table row or a phone block. */
export default function AdminOrderIdentity({
  locale,
  order,
  scenario,
}: {
  locale: Locale;
  order: AdminOrderRow;
  scenario: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <AdminOrderPhoto product={order.first_item} size="row" decorative />
      <div className="flex min-w-0 flex-col">
        <AdminOrderLink
          locale={locale}
          number={order.number}
          scenario={scenario}
          className="-my-2 text-[0.95rem] whitespace-nowrap"
        />
        <LocalTime
          iso={order.placed_at}
          locale={locale}
          kind="date"
          className="text-[0.84rem] whitespace-nowrap text-dusk-ink"
        />
      </div>
    </div>
  );
}
