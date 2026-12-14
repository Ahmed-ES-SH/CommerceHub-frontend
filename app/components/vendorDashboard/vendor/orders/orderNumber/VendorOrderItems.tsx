import Money from "@/app/components/global/Money";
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
export default function VendorOrderItems({ locale, order }: { locale: Locale; order: VendorOrder }) {
  const t = useTranslation("vendorOrders.details.items");
  const count = order.items.reduce((sum, item) => sum + item.qty, 0);

  return (
    <section
      aria-labelledby="order-items-heading"
      className="flex flex-col gap-5 rounded-2xl border border-kerb-line bg-canvas-white p-6 lg:col-span-2"
    >
      <div className="flex items-center justify-between gap-4">
        <h2 id="order-items-heading" className="font-heading text-[1.4rem] font-extrabold text-night-ink">
          {t.title}
        </h2>
        <span className="tnum text-[1rem] font-bold text-dusk-ink">{formatPlural(t.count, count, locale)}</span>
      </div>
      <ul className="m-0 flex list-none flex-col divide-y divide-kerb-line p-0">
        {order.items.map((item) => (
          <li key={item.id} className="flex flex-wrap items-center justify-between gap-5 py-4 first:pt-0 last:pb-0 sm:flex-nowrap">
            <div className="flex min-w-0 items-center gap-4">
              <VendorOrderThumb image={item.image} icon={item.icon} name={item.product_name} size="lg" />
              <span className="tnum shrink-0 font-heading text-[1.8rem] leading-none font-extrabold text-night-ink">
                {formatMessage(t.quantity, { count: formatNumber(item.qty, locale) })}
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <h3 className="font-heading text-[1.1rem] leading-tight font-extrabold text-night-ink">
                  <bdi>{item.product_name}</bdi>
                </h3>
                <p className="text-[0.95rem] text-dusk-ink">
                  {richMessage(t.variant, {
                    variant: <bdi>{item.variant_title}</bdi>,
                    sku: <bdi dir="ltr">{item.sku}</bdi>,
                  })}
                </p>
                <p className="tnum text-[0.92rem] text-dusk-ink">
                  {richMessage(t.each, { price: <Money cents={item.unit_price_cents} locale={locale} /> })}
                </p>
              </div>
            </div>
            <Money
              cents={item.line_total_cents}
              locale={locale}
              className="tnum shrink-0 font-heading text-[1.4rem] leading-none font-extrabold text-night-ink"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
