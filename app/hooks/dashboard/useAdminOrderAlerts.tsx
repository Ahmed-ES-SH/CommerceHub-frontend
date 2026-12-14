"use client";

import { useState } from "react";
import { sortOrderAlerts } from "@/app/helpers/dashboard/adminOrderView";
import { useResolveAdminAlert } from "@/app/hooks/dashboard/useResolveAdminAlert";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";

/* The alerts of one order, with the ones that were resolved on this page in their new state. */
export function useAdminOrderAlerts(serverAlerts: AdminAlert[]) {
  const resolvedToast = useTranslation("adminFrame.alertsPage.resolvedToast");
  const { showToast } = useToast();
  const [resolvedHere, setResolvedHere] = useState<AdminAlert[]>([]);
  const resolution = useResolveAdminAlert((resolved) => {
    setResolvedHere((earlier) => [...earlier, resolved]);
    showToast(resolvedToast, null);
  });
  const alerts = serverAlerts.map(
    (alert) => resolvedHere.find((resolved) => resolved.id === alert.id) ?? alert,
  );

  return {
    alerts: sortOrderAlerts(alerts),
    isResolvedHere: (alert: AdminAlert) => resolvedHere.some((resolved) => resolved.id === alert.id),
    resolution,
  };
}
