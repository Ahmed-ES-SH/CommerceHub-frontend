import { PackageCheck } from "lucide-react";
import AdminOrderPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderPanel";
import AdminOrderPhoto from "@/app/components/adminDashboard/shared/AdminOrderPhoto";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import { restockedAt } from "@/app/helpers/dashboard/adminOrderView";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The bought products, one compact row per product with quantity, unit price and line total. */
export default function AdminOrderItems({ locale, order }: { locale: Locale; order: AdminOrderProgress }) {
  const t = useTranslation("adminOrderDetails.items");
  const count = order.items.reduce((sum, item) => sum + item.qty, 0);
  const backInStockAt = restockedAt(order);

  return (
    <AdminOrderPanel
      id="order-items-title"
      title={t.title}
      meta={formatPlural(t.count, count, locale)}
    >
      <ul className="flex flex-col divide-y divide-kerb-line">
        {order.items.map((item) => (
          <li key={item.id} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
            <AdminOrderPhoto product={item} size="detail" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="min-w-0 text-[1rem] leading-tight font-bold">
                  <bdi>{item.product_name}</bdi>
                </h3>
                <p className="tnum flex-none font-bold whitespace-nowrap">
                  <Money cents={item.line_total_cents} locale={locale} />
                </p>
              </div>
              <p className="text-[0.92rem] text-dusk-ink">
                <bdi>{item.variant_title}</bdi>
              </p>
              <p className="text-[0.88rem] text-dusk-ink">
                {richMessage(t.sku, { sku: <bdi dir="ltr">{item.sku}</bdi> })}
              </p>
              <p className="tnum text-[0.9rem] text-dusk-ink">
                {formatMessage(t.quantity, { count: formatNumber(item.qty, locale) })}{" "}
                <Money cents={item.unit_price_cents} locale={locale} className="font-semibold text-night-ink" />
              </p>
            </div>
          </li>
        ))}
      </ul>
      {backInStockAt && (
        <p className="flex items-center gap-2 text-[0.9rem] font-semibold text-dusk-ink">
          <PackageCheck className="size-[18px] flex-none" aria-hidden="true" focusable="false" />
          <span>
            {richMessage(t.restocked, { date: <LocalTime iso={backInStockAt} locale={locale} kind="date" /> })}
          </span>
        </p>
      )}
    </AdminOrderPanel>
  );
}
