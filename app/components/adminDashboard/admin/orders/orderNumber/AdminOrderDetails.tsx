import AdminOrderAlerts from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderAlerts";
import AdminOrderCancel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCancel";
import AdminOrderCustomerPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCustomerPanel";
import AdminOrderHeading from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderHeading";
import AdminOrderItems from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderItems";
import AdminOrderMoneyPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderMoneyPanel";
import AdminOrderReceipt from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderReceipt";
import AdminOrderStorePanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderStorePanel";
import AdminOrderTimeline from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderTimeline";
import {
  adminCancelRow,
  adminOrderMoney,
  lateByMinutes,
  refundWasStopped,
  sortOrderAlerts,
} from "@/app/helpers/dashboard/adminOrderView";
import type { Locale } from "@/app/lib/global/locales";
import type { AdminOrder } from "@/app/lib/global/orderTypes";

/*
  The record page. The order holds the customer's email and address, so the
  client components (the alerts and "Cancel and refund") get only what they show.
*/
export default function AdminOrderDetails({ locale, order, now }: { locale: Locale; order: AdminOrder; now: number }) {
  const storeName = order.store.name;
  const customerName = order.customer.name;
  const totalCents = order.totals.grand_total_cents;

  return (
    <>
      <AdminOrderHeading locale={locale} order={order} now={now} />
      <AdminOrderAlerts
        locale={locale}
        alerts={sortOrderAlerts(order.alerts)}
        order={{
          storeName,
          customerName,
          totalCents,
          paymentStatus: order.payment_status,
          paidCents: order.paid_amount_cents,
          refundFailureReason: order.refund_failure_reason,
          lateByMinutes: lateByMinutes(order),
          refundStopped: refundWasStopped(order),
        }}
      />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <AdminOrderItems locale={locale} order={order} />
        <div className="flex min-w-0 flex-col gap-6 lg:col-start-2 lg:row-span-2">
          <AdminOrderReceipt locale={locale} order={order} />
          <AdminOrderMoneyPanel locale={locale} order={order} money={adminOrderMoney(order, now)} />
        </div>
        <div className="grid min-w-0 grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:col-start-1 lg:row-start-2">
          <AdminOrderCustomerPanel locale={locale} order={order} />
          <AdminOrderStorePanel locale={locale} store={order.store} />
        </div>
      </div>
      <AdminOrderTimeline locale={locale} order={order} />
      <AdminOrderCancel
        locale={locale}
        row={adminCancelRow(order)}
        order={{
          number: order.number,
          storeName,
          customerName,
          totalCents,
          shareCents: order.vendor_share_cents,
          couponCode: order.coupon_code,
        }}
      />
    </>
  );
}
