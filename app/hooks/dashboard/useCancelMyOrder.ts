"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cancelMyOrder, type CancelMyOrderCode } from "@/app/helpers/dashboard/cancelMyOrder";
import { orderMoved } from "@/app/helpers/dashboard/orderMoved";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = { initialOrder: ShopperOrder };

export default function useCancelMyOrder({ initialOrder }: Props) {
  const router = useRouter();
  const scenario = useMockScenario();
  const [orderState, setOrderState] = useState({ source: initialOrder, order: initialOrder });
  // A refresh hands over a new object for the same order. The sample cancellation
  // stays until the server's order differs in one of its three statuses.
  const serverMoved = orderMoved(orderState.source, initialOrder);
  const order = serverMoved ? initialOrder : orderState.order;
  const [dialog, setDialogState] = useState<"unpaid" | "refund" | null>(null);
  const [busy, setBusy] = useState(false);
  const [savedMessage, setMessage] = useState<"cancelledUnpaid" | "cancelledRefund" | null>(null);
  const message = serverMoved ? null : savedMessage;
  const [error, setError] = useState<CancelMyOrderCode | null>(null);

  useEffect(() => {
    function checkOrderWhenVisible() {
      if (document.visibilityState === "visible") router.refresh();
    }
    document.addEventListener("visibilitychange", checkOrderWhenVisible);
    return () => document.removeEventListener("visibilitychange", checkOrderWhenVisible);
  }, [router]);

  function setDialog(nextDialog: "unpaid" | "refund" | null) {
    if (nextDialog) setError(null);
    setDialogState(nextDialog);
  }

  async function confirmCancel() {
    setBusy(true);
    setError(null);
    const answer = await cancelMyOrder(order, scenario).finally(() => setBusy(false));
    if (!answer.ok) {
      setError(answer.code);
      if (answer.code !== "FAILED") router.refresh();
      return;
    }
    setOrderState({ source: initialOrder, order: answer.data });
    setDialog(null);
    setMessage(order.status === "pending_payment" ? "cancelledUnpaid" : "cancelledRefund");
  }

  return { order, dialog, setDialog, busy, message, error, confirmCancel };
}
