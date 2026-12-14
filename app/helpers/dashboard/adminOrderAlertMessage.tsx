import type { ReactNode } from "react";
import Money from "@/app/components/global/Money";
import { automaticRefundText } from "@/app/helpers/dashboard/automaticRefundText";
import { firstName } from "@/app/helpers/dashboard/firstName";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

type Text = Messages["adminOrderDetails"];

export type AdminOrderAlertMessage = {
  /** The large amount; null when the alert is not about one. */
  amount: ReactNode;
  headline: ReactNode;
  detail: ReactNode;
  /** One sentence, or the steps in order. */
  steps: ReactNode[];
};

type AlertContext = { alert: AdminAlert; order: AdminOrderProgress; text: Text; locale: Locale };

function refundFailedMessage({ alert, order, text, locale }: AlertContext): Omit<AdminOrderAlertMessage, "amount"> {
  const reason = order.refund_failure_reason ?? "unknown";
  const t = text.alert;
  return {
    headline: richMessage(t.stillOwed, { customer: <bdi>{alert.customer.name}</bdi> }),
    detail: text.refundReasons[reason],
    steps: [
      t.findPayment,
      reason === "charge_for_pending_refund_disputed"
        ? t.answerDispute
        : richMessage(t.sendAgain, {
            amount: <Money cents={alert.amount_cents ?? order.total_cents} locale={locale} />,
            customer: <bdi>{firstName(alert.customer.name)}</bdi>,
          }),
      t.comeBack,
    ],
  };
}

function automaticRefundMessage(
  { alert, order, text }: AlertContext,
  detail: ReactNode,
): Omit<AdminOrderAlertMessage, "amount"> {
  return {
    headline: richMessage(automaticRefundText(order.payment_status, text.alert), {
      customer: <bdi>{alert.customer.name}</bdi>,
    }),
    detail,
    steps: [text.alert.checkRefund],
  };
}

/** What the dark panel says for each kind of alert (build notes 12, "Alert panel"). */
export function adminOrderAlertMessage(context: AlertContext): AdminOrderAlertMessage {
  const { alert, order, text, locale } = context;
  const t = text.alert;
  const amount = alert.amount_cents === null ? null : <Money cents={alert.amount_cents} locale={locale} />;
  switch (alert.type) {
    case "refund_failed":
      return { amount, ...refundFailedMessage(context) };
    case "auto_refund_order_not_payable": {
      const lateBy = alert.late_by_minutes;
      return { amount, ...automaticRefundMessage(context, lateBy === null ? null : formatPlural(t.lateBy, lateBy, locale)) };
    }
    case "auto_refund_amount_mismatch": {
      const total = <Money cents={order.total_cents} locale={locale} />;
      return { amount, ...automaticRefundMessage(context, richMessage(t.orderTotal, { total })) };
    }
    case "webhook_processing_failed":
      return { amount: null, headline: null, detail: t.webhook, steps: [t.compare] };
  }
}
