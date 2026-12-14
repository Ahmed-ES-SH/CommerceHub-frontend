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

/* The products as they were bought. One product gets a large photo, several get one row each. */
export default function AdminOrderItems({ locale, order }: { locale: Locale; order: AdminOrderProgress }) {
  const t = useTranslation("adminOrderDetails.items");
  const count = order.items.reduce((sum, item) => sum + item.qty, 0);
  const backInStockAt = restockedAt(order);

  return (
    <AdminOrderPanel
      id="order-items-title"
      className="md:col-span-2"
      title={
        <span className="flex flex-wrap items-baseline justify-between gap-x-4">
          {t.title}
          <span className="tnum font-sans text-[0.94rem] font-semibold text-dusk-ink">
            {formatPlural(t.count, count, locale)}
          </span>
        </span>
      }
    >
      <ul className="flex flex-col divide-y divide-kerb-line">
        {order.items.map((item) => (
          <li key={item.id} className="flex items-start gap-5 py-4 first:pt-0 last:pb-0 max-sm:gap-4">
            <AdminOrderPhoto product={item} size={order.items.length === 1 ? "single" : "item"} />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="tnum font-heading text-[1.6rem] leading-none font-extrabold">
                {formatMessage(t.quantity, { count: formatNumber(item.qty, locale) })}
              </p>
              <h3 className="text-[1.15rem] leading-tight font-bold">
                <bdi>{item.product_name}</bdi>
              </h3>
              <p className="text-[0.95rem] text-dusk-ink">
                <bdi>{item.variant_title}</bdi>
              </p>
              <p className="text-[0.9rem] text-dusk-ink">
                {richMessage(t.sku, { sku: <bdi dir="ltr">{item.sku}</bdi> })}
              </p>
              <p className="tnum pt-1 font-heading text-[1.3rem] leading-none font-extrabold">
                <Money cents={item.line_total_cents} locale={locale} />
              </p>
              {item.qty > 1 && (
                <p className="tnum text-[0.9rem] text-dusk-ink">
                  {richMessage(t.each, { price: <Money cents={item.unit_price_cents} locale={locale} /> })}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
      {backInStockAt && (
        <p className="mt-auto inline-flex w-fit items-center gap-2 rounded-xl bg-pavement px-3.5 py-2.5 text-[0.9rem] font-semibold">
          <PackageCheck className="size-[18px] flex-none" aria-hidden="true" focusable="false" />
          <span>
            {richMessage(t.restocked, { date: <LocalTime iso={backInStockAt} locale={locale} kind="date" /> })}
          </span>
        </p>
      )}
    </AdminOrderPanel>
  );
}
