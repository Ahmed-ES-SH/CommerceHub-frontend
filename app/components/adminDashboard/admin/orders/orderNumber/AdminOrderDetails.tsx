"use client";

import { useEffect, useRef, type ReactNode } from "react";
import AdminOrderAlerts from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderAlerts";
import AdminOrderCancel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCancel";
import AdminOrderCancelDialog from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCancelDialog";
import AdminOrderHeading from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderHeading";
import AdminOrderItems from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderItems";
import AdminOrderMoneyPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderMoneyPanel";
import AdminOrderTimeline from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderTimeline";
import { ADMIN_CAN_CANCEL, adminCancelRow, adminOrderMoney } from "@/app/helpers/dashboard/adminOrderView";
import { useAdminOrder } from "@/app/hooks/dashboard/useAdminOrder";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Everything on the record page that cancelling changes at the same time. */
export default function AdminOrderDetails({
  locale,
  order: serverOrder,
  alerts,
  now,
  customer,
  store,
  receipt,
}: {
  locale: Locale;
  order: AdminOrderProgress;
  alerts: AdminAlert[];
  now: string;
  customer: ReactNode;
  store: ReactNode;
  receipt: ReactNode;
}) {
  const { order, cancelledHere, asking, busy, failed, ask, close, cancel } = useAdminOrder(serverOrder);
  const titleRef = useRef<HTMLSpanElement>(null);

  // The cancel button is gone after it worked, so the focus goes to the title above the new badges.
  useEffect(() => {
    if (cancelledHere) titleRef.current?.focus();
  }, [cancelledHere]);

  return (
    <>
      <AdminOrderHeading locale={locale} order={order} titleRef={titleRef} />
      <AdminOrderAlerts locale={locale} order={order} alerts={alerts} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr]">
        <AdminOrderItems locale={locale} order={order} />
        <div className="flex min-w-0 flex-col gap-6 lg:col-start-2 lg:row-span-2">
          {receipt}
          <AdminOrderMoneyPanel locale={locale} order={order} money={adminOrderMoney(order, now)} />
        </div>
        <div className="grid min-w-0 grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:col-start-1 lg:row-start-2">
          {customer}
          {store}
        </div>
      </div>
      <AdminOrderTimeline locale={locale} order={order} />
      <AdminOrderCancel locale={locale} order={order} row={adminCancelRow(order)} onAsk={ask} />
      {ADMIN_CAN_CANCEL && (
        <AdminOrderCancelDialog
          locale={locale}
          order={order}
          open={asking}
          busy={busy}
          failed={failed}
          onClose={close}
          onConfirm={cancel}
        />
      )}
    </>
  );
}
