"use client";

import AdminOrderAlert from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderAlert";
import AdminOrderResolvedAlert from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderResolvedAlert";
import AdminAlertResolveDialog from "@/app/components/adminDashboard/shared/AdminAlertResolveDialog";
import { useAdminOrderAlerts } from "@/app/hooks/dashboard/useAdminOrderAlerts";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The alerts of the order: a dark panel for each open one, a white one for each that is resolved. */
export default function AdminOrderAlerts({
  locale,
  order,
  alerts: serverAlerts,
}: {
  locale: Locale;
  order: AdminOrderProgress;
  alerts: AdminAlert[];
}) {
  const { alerts, isResolvedHere, resolution } = useAdminOrderAlerts(serverAlerts);

  return (
    <>
      {alerts.map((alert) =>
        alert.state === "open" ? (
          <AdminOrderAlert
            key={alert.id}
            locale={locale}
            order={order}
            alert={alert}
            onResolve={() => resolution.open(alert)}
          />
        ) : (
          <AdminOrderResolvedAlert
            key={alert.id}
            locale={locale}
            alert={alert}
            resolvedHere={isResolvedHere(alert)}
          />
        ),
      )}
      {resolution.alert && (
        <AdminAlertResolveDialog
          alert={resolution.alert}
          locale={locale}
          busy={resolution.busy}
          error={resolution.error}
          onCancel={resolution.close}
          onConfirm={resolution.confirm}
        />
      )}
    </>
  );
}
