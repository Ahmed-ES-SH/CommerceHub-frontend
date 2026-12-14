import Link from "next/link";
import AdminOrderPhoto from "@/app/components/adminDashboard/shared/AdminOrderPhoto";
import LocalTime from "@/app/components/global/LocalTime";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import type { AdminOrderRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";

/*
  An order's photo, number and date. The number is the row's one real link;
  its ::after covers the nearest positioned ancestor, so the row or block
  that holds this must be "relative" to open the order wherever it is hit.
*/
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
    <div className="flex min-w-0 items-center gap-2.5">
      <AdminOrderPhoto product={order.first_item} size="row" />
      <div className="flex min-w-0 flex-col">
        <Link
          href={withScenario(routes.admin.order(locale, order.number), scenario)}
          className="text-[0.95rem] font-bold whitespace-nowrap text-night-ink after:absolute after:inset-0 hover:text-awning-cobalt"
        >
          <bdi dir="ltr" className="tnum">{order.number}</bdi>
        </Link>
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
