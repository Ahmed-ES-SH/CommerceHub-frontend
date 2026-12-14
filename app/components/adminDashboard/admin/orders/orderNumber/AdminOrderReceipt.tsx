import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";
import AdminOrderPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderPanel";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import type { AdminOrder } from "@/app/lib/global/orderTypes";

/*
  The totals of the order, ready from the server. Without a payment the
  panel is called "Order total", because the customer has paid nothing. A
  payment of another amount gets its own line (build notes 12).
*/
export default function AdminOrderReceipt({ locale, order }: { locale: Locale; order: AdminOrder }) {
  const t = getTranslations(locale, "adminOrderDetails").receipt;
  const { totals, paid_amount_cents: paidCents } = order;
  const paidOtherAmount = paidCents !== null && paidCents !== totals.grand_total_cents;

  return (
    <AdminOrderPanel id="order-receipt-title" title={order.paid_at ? t.title : t.titleUnpaid}>
      <dl className="flex flex-col gap-3">
        <ReceiptLine label={t.subtotal}>
          <Money cents={totals.subtotal_cents} locale={locale} />
        </ReceiptLine>
        {order.coupon_code && totals.discount_cents > 0 && (
          <ReceiptLine label={richMessage(t.discount, { code: <bdi dir="ltr">{order.coupon_code}</bdi> })}>
            <bdi dir="ltr">
              −<Money cents={totals.discount_cents} locale={locale} />
            </bdi>
          </ReceiptLine>
        )}
        <ReceiptLine label={t.shipping}>
          <Money cents={totals.shipping_cents} locale={locale} />
        </ReceiptLine>
        <ReceiptLine label={t.tax}>
          <Money cents={totals.tax_cents} locale={locale} />
        </ReceiptLine>
        <div className="flex items-baseline justify-between gap-4 border-t-2 border-night-ink pt-3">
          <dt className="text-[1.05rem] font-bold">{t.total}</dt>
          <dd className="tnum font-heading text-[2rem] leading-none font-extrabold">
            <Money cents={totals.grand_total_cents} locale={locale} />
          </dd>
        </div>
      </dl>
      {paidOtherAmount && (
        <p className="flex items-center gap-2 font-semibold text-error-brick">
          <CircleAlert className="size-5 flex-none" aria-hidden="true" focusable="false" />
          <span>
            {richMessage(t.otherAmount, {
              customer: <bdi>{order.customer.name}</bdi>,
              amount: <Money cents={paidCents} locale={locale} className="tnum" />,
            })}
          </span>
        </p>
      )}
      {order.paid_at && (
        <p className="mt-auto text-[0.92rem] text-dusk-ink">
          {richMessage(t.paidOn, {
            date: <LocalTime iso={order.paid_at} locale={locale} kind="dateTime" />,
          })}
        </p>
      )}
    </AdminOrderPanel>
  );
}

function ReceiptLine({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 text-[0.98rem]">
      <dt className="text-dusk-ink">{label}</dt>
      <dd className="tnum font-semibold">{children}</dd>
    </div>
  );
}
