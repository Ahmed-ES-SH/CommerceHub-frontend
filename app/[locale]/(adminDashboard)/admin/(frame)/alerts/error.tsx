"use client";

import AlertsFailure from "@/app/components/adminDashboard/admin/alerts/AlertsFailure";

export default function AlertsError({ retry }: { retry: () => void }) {
  return <AlertsFailure retry={retry} />;
}
