"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { resolveAdminAlert, type ResolveAdminAlertCode } from "@/app/helpers/dashboard/resolveAdminAlert";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";

export function useResolveAdminAlert(onResolved: (alert: AdminAlert) => void) {
  const scenario = useMockScenario();
  const router = useRouter();
  const demoReadOnly = useAdminDemoReadOnly();
  const [alert, setAlert] = useState<AdminAlert | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<ResolveAdminAlertCode | null>(null);

  function open(nextAlert: AdminAlert) {
    setAlert(nextAlert);
    setError(null);
  }

  async function confirm(note: string) {
    if (!alert) return;
    setBusy(true);
    const answer = await resolveAdminAlert(alert, note, scenario).finally(() => setBusy(false));
    if (!answer.ok) {
      if (demoReadOnly(answer.code, () => setAlert(null))) return;
      setError(answer.code);
      if (answer.code === "ALREADY_RESOLVED") router.refresh();
      return;
    }
    onResolved(answer.data);
    setAlert(null);
  }

  return { alert, open, close: () => setAlert(null), busy, error, confirm };
}
