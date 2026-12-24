import AdminOrderLink from "@/app/components/adminDashboard/shared/AdminOrderLink";
import AdminOrderPhoto from "@/app/components/adminDashboard/shared/AdminOrderPhoto";
import LocalTime from "@/app/components/global/LocalTime";
import type { AdminOrderRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  An order's photo, number and date, the same at the head of a table row or a
  phone block. The number is the row's one real link; its ::after covers the
  nearest positioned ancestor, so the row or block must be "relative".
*/
export default function AdminOrderIdentity({
  locale,
  order,
}: {
  locale: Locale;
  order: AdminOrderRow;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <AdminOrderPhoto product={order.first_item} size="row" decorative />
      <div className="flex min-w-0 flex-col">
        <AdminOrderLink
          href={routes.admin.order(locale, order.number)}
          number={order.number}
          className="-my-2 text-[0.95rem] whitespace-nowrap after:absolute after:inset-0"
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
