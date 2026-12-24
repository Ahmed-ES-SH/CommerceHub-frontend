import Money from "@/app/components/global/Money";
import VendorOrderPrintButton from "@/app/components/vendorDashboard/vendor/orders/orderNumber/VendorOrderPrintButton";
import VendorOrderThumb from "@/app/components/vendorDashboard/shared/VendorOrderThumb";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { formatNumber } from "@/app/helpers/global/formatNumber";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  The items to pack (build notes 7): the quantity first and large, the name,
  the version with its SKU, and what each costs; the line total at the end.
*/
export default function VendorOrderItems({
  locale,
  order,
  showPrint,
}: {
  locale: Locale;
  order: VendorOrder;
  showPrint: boolean;
}) {
  const t = useTranslation("vendorOrders.details.items");
  const count = order.items.reduce((sum, item) => sum + item.qty, 0);
  const itemRow =
    "grid grid-cols-1 gap-y-2 py-4 first:pt-0 last:pb-0 sm:flex sm:flex-nowrap sm:items-center sm:justify-between sm:gap-5";
  const lineTotal =
    "tnum shrink-0 justify-self-end whitespace-nowrap font-heading text-[1.15rem] leading-none font-bold text-night-ink";

  return (
    <section
      aria-labelledby="order-items-heading"
      className="flex flex-col gap-5 self-start rounded-2xl border border-kerb-line bg-canvas-white p-6 lg:col-span-2 lg:row-start-1"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="order-items-heading" className="text-[1.25rem] font-bold text-night-ink">
          {t.title}
        </h2>
        <div className="flex flex-wrap items-center gap-3">
          {showPrint && <VendorOrderPrintButton />}
          <span className="tnum text-[1rem] font-bold text-dusk-ink">{formatPlural(t.count, count, locale)}</span>
        </div>
      </div>
      <ul className="m-0 flex list-none flex-col divide-y divide-kerb-line p-0">
        {order.items.map((item) => (
          <li key={item.id} className={itemRow}>
            <div className="flex min-w-0 items-start gap-4 sm:items-center">
              <VendorOrderThumb image={item.image} icon={item.icon} name={item.product_name} size="lg" />
              <span className="tnum shrink-0 font-heading text-[1.8rem] leading-none font-extrabold text-night-ink">
                {formatMessage(t.quantity, { count: formatNumber(item.qty, locale) })}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="font-sans text-[1.05rem] leading-tight font-semibold text-night-ink">
                  <bdi>{item.product_name}</bdi>
                </h3>
                <p className="flex flex-col gap-y-1 text-[0.95rem] text-dusk-ink sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-2 sm:gap-y-0">
                  {/* A product without options has no version to name. */}
                  {item.variant_title && <span><bdi>{item.variant_title}</bdi></span>}
                  <span className="inline-flex items-center gap-x-2 whitespace-nowrap">
                    {item.variant_title && <span aria-hidden="true" className="hidden sm:inline">·</span>}
                    <span>{richMessage(t.sku, { sku: <bdi dir="ltr">{item.sku}</bdi> })}</span>
                  </span>
                </p>
                <p className="tnum text-[0.92rem] text-dusk-ink">
                  {richMessage(t.each, { price: <Money cents={item.unit_price_cents} locale={locale} /> })}
                </p>
              </div>
            </div>
            <Money
              cents={item.line_total_cents}
              locale={locale}
              className={lineTotal}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
