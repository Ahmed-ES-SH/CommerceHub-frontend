import MyOrderWindow from "@/app/components/userDashboard/orders/MyOrderWindow";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { MyOrder } from "@/app/helpers/dashboard/getMyOrders";
import type { Locale } from "@/app/lib/global/locales";

type MyOrdersListProps = { locale: Locale; orders: MyOrder[] };

/* One page of orders, in shop windows, two per row on wide screens. */
export default function MyOrdersList({ locale, orders }: MyOrdersListProps) {
  const t = getTranslations(locale, "myOrders");

  return (
    <section aria-label={t.listLabel} className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {orders.map((order) => (
        <MyOrderWindow key={order.id} order={order} locale={locale} />
      ))}
    </section>
  );
}
