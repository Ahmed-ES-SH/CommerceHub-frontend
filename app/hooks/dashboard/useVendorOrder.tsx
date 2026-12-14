"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  cancelVendorOrder,
  changeVendorDelivery,
} from "@/app/helpers/dashboard/changeVendorOrder";
import { orderMoved } from "@/app/helpers/dashboard/orderMoved";
import type { DeliveryStep } from "@/app/helpers/dashboard/vendorOrderView";
import { useMockScenario } from "@/app/hooks/global/useMockScenario";
import { useToast } from "@/app/hooks/global/useToast";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/** What the seller is asked to confirm: a delivery step or the cancellation. */
export type VendorOrderDialog = DeliveryStep | "cancel";

/*
  The order of the details page and the two things the seller can do to it
  (build notes 7). An answer replaces the order on the page until the server
  says something else about its statuses. "Changed by someone else" closes
  the question, says so and reads the order again; any other failure keeps the
  question open with "Try again" and nothing is lost. The question stays
  after it closes, so the dialog keeps its words while it fades out and
  focus goes back to the button that opened it.
*/
export default function useVendorOrder(initialOrder: VendorOrder) {
  const t = useTranslation("vendorOrders.details.dialog");
  const router = useRouter();
  const scenario = useMockScenario();
  const toast = useToast();
  const [saved, setSaved] = useState<{ source: VendorOrder; order: VendorOrder } | null>(null);
  const [question, setQuestion] = useState<VendorOrderDialog | null>(null);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  // A refresh hands over a new object for the same order, so the answer stays
  // until the server's statuses differ from the ones the answer was built on.
  const order = saved && !orderMoved(saved.source, initialOrder) ? saved.order : initialOrder;

  function ask(next: VendorOrderDialog) {
    setFailed(false);
    setQuestion(next);
    setOpen(true);
  }

  async function confirm() {
    if (!question) return;
    setBusy(true);
    setFailed(false);
    const answer = await (
      question === "cancel"
        ? cancelVendorOrder(order, scenario)
        : changeVendorDelivery(order, question, scenario)
    ).finally(() => setBusy(false));

    if (answer.ok) {
      setSaved({ source: initialOrder, order: answer.data });
      setOpen(false);
    } else if (answer.code === "CHANGED") {
      setSaved(null);
      setOpen(false);
      toast.showToast(t.changed, null);
      router.refresh();
    } else {
      setFailed(true);
    }
  }

  return { order, question, open, ask, close: () => setOpen(false), busy, failed, confirm };
}
