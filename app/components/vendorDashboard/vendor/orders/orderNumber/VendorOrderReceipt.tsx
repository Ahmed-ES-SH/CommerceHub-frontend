import Money from "@/app/components/global/Money";
import { paidTheTotal } from "@/app/helpers/dashboard/orderPayment";
import { formatMoney } from "@/app/helpers/global/formatMoney";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  What the customer paid (build notes 7): every line comes ready from the
  order's totals. With a coupon, a discount line sits under the subtotal.
  Without a payment of that total, the heading only says what the order costs.
*/
export default function VendorOrderReceipt({ locale, order }: { locale: Locale; order: VendorOrder }) {
  const t = useTranslation("vendorOrders.details.receipt");
  const { totals } = order;
  const line = "flex items-center justify-between gap-3 text-[1rem]";

  return (
    <section
      aria-labelledby="order-receipt-heading"
      className="flex flex-col gap-5 bg-canvas-white p-6"
    >
      <h2 id="order-receipt-heading" className="text-[1.25rem] font-bold text-night-ink">
        {paidTheTotal(order) ? t.title : t.orderTotal}
      </h2>
      <dl className="m-0 flex flex-col gap-3">
        <div className={line}>
          <dt className="text-dusk-ink">{t.subtotal}</dt>
          <dd className="tnum m-0 font-semibold text-night-ink">
            <Money cents={totals.subtotal_cents} locale={locale} />
          </dd>
        </div>
        {order.coupon_code && totals.discount_cents > 0 && (
          <div className={line}>
            <dt className="min-w-0 wrap-anywhere text-dusk-ink">
              {richMessage(t.discount, { code: <bdi dir="ltr">{order.coupon_code}</bdi> })}
            </dt>
            <dd className="tnum m-0 font-semibold whitespace-nowrap text-night-ink">
              <bdi dir="ltr">−{formatMoney(totals.discount_cents, locale)}</bdi>
            </dd>
          </div>
        )}
        <div className={line}>
          <dt className="text-dusk-ink">{t.shipping}</dt>
          <dd className="tnum m-0 font-semibold text-night-ink">
            <Money cents={totals.shipping_cents} locale={locale} />
          </dd>
        </div>
        <div className={line}>
          <dt className="text-dusk-ink">{t.tax}</dt>
          <dd className="tnum m-0 font-semibold text-night-ink">
            <Money cents={totals.tax_cents} locale={locale} />
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-3 border-t-2 border-night-ink pt-3">
          <dt className="text-[1.05rem] font-bold text-night-ink">{t.total}</dt>
          <dd className="tnum m-0 font-heading text-[2rem] leading-none font-extrabold text-night-ink">
            <Money cents={totals.grand_total_cents} locale={locale} />
          </dd>
        </div>
      </dl>
    </section>
  );
}
