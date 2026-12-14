"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { cancelAdminOrder } from "@/app/helpers/dashboard/cancelAdminOrder";
import { orderMoved } from "@/app/helpers/dashboard/orderMoved";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { useAdminActionScenario } from "@/app/hooks/dashboard/useAdminActionScenario";
import { useAdminDemoReadOnly } from "@/app/hooks/dashboard/useAdminDemoReadOnly";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";

/*
  The order of the details page and "Cancel and refund" (build notes 12). The
  answer stays on the page until the server's statuses differ from the ones
  it was built on. An order that changed meanwhile closes the question, says
  so and is read again; a failed request keeps the question open.
*/
export function useAdminOrder(serverOrder: AdminOrderProgress) {
  const t = useTranslation("adminOrderDetails.dialog");
  const router = useRouter();
  const { showToast } = useToast();
  const scenario = useAdminActionScenario();
  const demoReadOnly = useAdminDemoReadOnly();
  const [saved, setSaved] = useState<{ source: AdminOrderProgress; order: AdminOrderProgress } | null>(null);
  const [asking, setAsking] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const order = saved && !orderMoved(saved.source, serverOrder) ? saved.order : serverOrder;
  const close = () => setAsking(false);

  function ask() {
    setFailed(false);
    setAsking(true);
  }

  async function cancel() {
    setBusy(true);
    setFailed(false);
    const answer = await cancelAdminOrder(order, scenario).finally(() => setBusy(false));
    if (answer.ok) {
      setSaved({ source: serverOrder, order: answer.data });
      close();
      showToast(formatMessage(t.done, { number: isolate(order.number) }), null);
    } else if (answer.code === "CHANGED") {
      close();
      setSaved(null);
      showToast(t.changed, null);
      router.refresh();
    } else if (!demoReadOnly(answer.code, close)) {
      setFailed(true);
    }
  }

  return { order, cancelledHere: order !== serverOrder, asking, busy, failed, ask, close, cancel };
}
