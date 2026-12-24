import AdminOrderCopyNumber from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCopyNumber";
import AdminOrderBadges from "@/app/components/adminDashboard/shared/AdminOrderBadges";
import DashboardPageHeading from "@/app/components/global/DashboardPageHeading";
import LocalTime from "@/app/components/global/LocalTime";
import { adminDeliveryNeedsAction } from "@/app/helpers/dashboard/adminOrderAttention";
import { ADMIN_ORDER_TITLE_ID } from "@/app/helpers/dashboard/adminOrderView";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import type { AdminOrder } from "@/app/lib/global/orderTypes";
import { routes } from "@/app/lib/global/routes";

/* The record heading: back to the list, the order number with copy, placement line, then the three status pills. */
export default function AdminOrderHeading({ locale, order, now }: { locale: Locale; order: AdminOrder; now: number }) {
  const t = getTranslations(locale, "adminOrderDetails");

  return (
    <div className="flex flex-col gap-3">
      <DashboardPageHeading
        title={
          <span id={ADMIN_ORDER_TITLE_ID} tabIndex={-1} className="outline-none">
            {richMessage(t.title, { number: <bdi dir="ltr" className="tnum">{order.number}</bdi> })}
          </span>
        }
        description={richMessage(t.placed, {
          customer: <bdi>{order.customer.name}</bdi>,
          date: <LocalTime iso={order.placed_at} locale={locale} kind="dateTime" className="whitespace-nowrap" />,
        })}
        back={{ href: routes.admin.orders(locale), label: t.back }}
        action={<AdminOrderCopyNumber number={order.number} />}
      />
      <AdminOrderBadges locale={locale} order={order} needsDelivery={adminDeliveryNeedsAction(order, now)} />
    </div>
  );
}
