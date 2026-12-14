import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import { countryName } from "@/app/helpers/global/countryName";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { order: ShopperOrder; locale: Locale };

export default function OrderReceipt({ order, locale }: Props) {
  const t = useTranslation("myOrders.details");
  const address = order.shipping_address;
  const addressParts = [
    address.recipient_name,
    address.line1,
    address.line2,
    address.city,
    address.state,
    address.postal_code,
    countryName(address.country, locale),
    address.phone,
  ].filter((part): part is string => Boolean(part));

  return (
    <section aria-labelledby="receipt-heading" className="rounded-xl border border-kerb-line bg-canvas-white p-5 sm:p-6">
      <h2 id="receipt-heading" className="text-xl font-bold text-night-ink">{t.receipt}</h2>
      <dl className="mt-4 space-y-3">
        <ReceiptLine label={t.subtotal} cents={order.totals.subtotal_cents} locale={locale} />
        {order.coupon_code && (
          <div className="flex justify-between gap-4">
            <dt>{t.discount} (<bdi dir="ltr">{order.coupon_code}</bdi>)</dt>
            <dd><Money cents={-order.totals.discount_cents} locale={locale} /></dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt>{t.shipping}</dt>
          <dd>{order.totals.shipping_cents === 0 ? t.free : <Money cents={order.totals.shipping_cents} locale={locale} />}</dd>
        </div>
        <ReceiptLine label={t.taxRate} cents={order.totals.tax_cents} locale={locale} />
        <div className="flex justify-between gap-4 border-t border-kerb-line pt-3 text-lg font-bold">
          <dt>{t.total}</dt>
          <dd><Money cents={order.totals.grand_total_cents} locale={locale} /></dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>{order.paid_at ? t.paidOn : t.paid}</dt>
          <dd>{order.paid_at ? <LocalTime iso={order.paid_at} locale={locale} kind="date" /> : t.notPaid}</dd>
        </div>
        {order.refunded_at && (
          <div className="flex justify-between gap-4">
            <dt>{t.refunded}</dt>
            <dd><LocalTime iso={order.refunded_at} locale={locale} kind="date" /></dd>
          </div>
        )}
      </dl>
      <h2 className="mt-6 text-lg font-bold text-night-ink">{t.shipTo}</h2>
      <address className="mt-2 not-italic text-dusk-ink" dir="auto">
        {addressParts.map((part, index) => (
          <span key={`${index}-${part}`} className="block">{part}</span>
        ))}
      </address>
    </section>
  );
}

function ReceiptLine({ label, cents, locale }: { label: string; cents: number; locale: Locale }) {
  return (
    <div className="flex justify-between gap-4">
      <dt>{label}</dt>
      <dd><Money cents={cents} locale={locale} /></dd>
    </div>
  );
}
