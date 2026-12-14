"use client";

import { useEffect, useRef, type ReactNode } from "react";
import AdminOrderAlerts from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderAlerts";
import AdminOrderCancel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCancel";
import AdminOrderCancelDialog from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCancelDialog";
import AdminOrderItems from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderItems";
import AdminOrderMoneyPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderMoneyPanel";
import AdminOrderTimeline from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderTimeline";
import AdminOrderTitle from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderTitle";
import AdminOrderBadges from "@/app/components/adminDashboard/shared/AdminOrderBadges";
import LocalTime from "@/app/components/global/LocalTime";
import { ADMIN_CAN_CANCEL, adminCancelRow, adminOrderMoney } from "@/app/helpers/dashboard/adminOrderView";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useAdminOrder } from "@/app/hooks/dashboard/useAdminOrder";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/*
  Everything on the page that cancelling changes at the same time: the
  badges, the items' way back, the money, the timeline and the cancel row.
  On a phone the panels stand in the order of build notes 12, "Mobile".
*/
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
  const t = useTranslation("adminOrderDetails");
  const { order, cancelledHere, asking, busy, failed, ask, close, cancel } = useAdminOrder(serverOrder);
  const titleRef = useRef<HTMLHeadingElement>(null);

  // The cancel button is gone after it worked, so the focus goes to the title above the new badges.
  useEffect(() => {
    if (cancelledHere) titleRef.current?.focus();
  }, [cancelledHere]);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <AdminOrderTitle locale={locale} orderNumber={order.number} titleRef={titleRef} />
          <p className="text-[0.98rem] text-dusk-ink">
            {richMessage(t.placed, {
              customer: <bdi>{order.customer_name}</bdi>,
              date: <LocalTime iso={order.placed_at} locale={locale} kind="dateTime" />,
            })}
          </p>
        </div>
        <AdminOrderBadges order={order} />
      </div>
      <AdminOrderAlerts locale={locale} order={order} alerts={alerts} />
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-4">
        <AdminOrderItems locale={locale} order={order} />
        {customer}
        {store}
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
        {receipt}
        <AdminOrderMoneyPanel locale={locale} order={order} money={adminOrderMoney(order, now)} />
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
