"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { cancelMyOrder, type CancelMyOrderCode } from "@/app/helpers/dashboard/cancelMyOrder";
import { orderMoved } from "@/app/helpers/dashboard/orderMoved";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

/**
 * What the page says above the delivery steps after a dialog closes:
 * a success (role="status") or the API's refusal (role="alert").
 */
export type CancelNotice = {
  kind: "success" | "refusal";
  text: "cancelledUnpaid" | "cancelledRefund" | "tooLate" | "alreadyPaid";
};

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
  const [notice, setNotice] = useState<CancelNotice | null>(null);
  const [error, setError] = useState<CancelMyOrderCode | null>(null);

  useEffect(() => {
    function checkOrderWhenVisible() {
      if (document.visibilityState === "visible") router.refresh();
    }
    document.addEventListener("visibilitychange", checkOrderWhenVisible);
    return () => document.removeEventListener("visibilitychange", checkOrderWhenVisible);
  }, [router]);

  function setDialog(nextDialog: "unpaid" | "refund" | null) {
    // A new question replaces the answer of the last one, and its opener has focus again.
    if (nextDialog) {
      setError(null);
      setNotice(null);
    }
    setDialogState(nextDialog);
  }

  async function confirmCancel() {
    setBusy(true);
    setError(null);
    const answer = await cancelMyOrder(order, scenario).finally(() => setBusy(false));
    if (!answer.ok) {
      // A broken connection keeps the dialog open for a retry; a refusal closes
      // it and explains itself in the page, where the refreshed order arrives.
      if (answer.code === "FAILED") {
        setError(answer.code);
        return;
      }
      setNotice({ kind: "refusal", text: answer.code === "ORDER_NOT_CANCELLABLE" ? "tooLate" : "alreadyPaid" });
      setDialogState(null);
      router.refresh();
      return;
    }
    setOrderState({ source: initialOrder, order: answer.data });
    setDialogState(null);
    setNotice({ kind: "success", text: order.status === "pending_payment" ? "cancelledUnpaid" : "cancelledRefund" });
  }

  return { order, dialog, setDialog, busy, notice, error, confirmCancel };
}
