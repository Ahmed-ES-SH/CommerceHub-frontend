import type { ReactNode } from "react";
import Money from "@/app/components/global/Money";
import { automaticRefundText } from "@/app/helpers/dashboard/automaticRefundText";
import { firstName } from "@/app/helpers/dashboard/firstName";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderAlertType, PaymentStatus, RefundFailureReason } from "@/app/lib/global/orderTypes";
import type { Messages } from "@/app/lib/global/translations";

type Text = Messages["adminOrderDetails"];

/** What an alert's panel and dialog need of their order: no email and no address. */
export type AdminOrderAlertFacts = {
  storeName: string;
  customerName: string;
  paymentStatus: PaymentStatus;
  /** What has to go back, or went back; null when nothing was paid. */
  paidCents: number | null;
  totalCents: number;
  refundFailureReason: RefundFailureReason | null;
  lateByMinutes: number | null;
  /** Somebody resolved the failed refund while the payment still waits for it. */
  refundStopped: boolean;
};

/** What has to reach the customer: what they paid, or the total when no payment says. */
export function owedCents({ paidCents, totalCents }: AdminOrderAlertFacts): number {
  return paidCents ?? totalCents;
}

export type AdminOrderAlertMessage = {
  /** The large amount; null when the alert is not about one. */
  amount: ReactNode;
  headline: ReactNode;
  detail: ReactNode;
  /** One sentence, or the steps in order. */
  steps: ReactNode[];
};

type AlertContext = { facts: AdminOrderAlertFacts; text: Text; locale: Locale };
type AlertBody = Omit<AdminOrderAlertMessage, "amount">;

/*
  A "Refund failed" alert also stands while the request to Stripe keeps failing
  (the refund may still have been made) and after a later request worked.
*/
function refundFailedMessage({ facts, text, locale }: AlertContext): AlertBody {
  const t = text.alert;
  const customer = <bdi>{facts.customerName}</bdi>;
  const amount = <Money cents={owedCents(facts)} locale={locale} />;
  const repay = { amount, customer: <bdi>{firstName(facts.customerName)}</bdi> };

  if (facts.paymentStatus === "refunded") {
    return { headline: richMessage(t.refundedSince, { customer }), detail: null, steps: [t.checkRefund] };
  }
  // CommerceHub keeps sending this request while the alert is open, so repaying by hand comes after resolving.
  if (facts.paymentStatus === "refund_pending") {
    return {
      headline: t.requestFailing,
      detail: t.requestFailingDetail,
      steps: [t.checkBeforeRepay, t.resolveBeforeRepay, richMessage(t.repayIfMissing, repay)],
    };
  }
  const reason = facts.refundFailureReason ?? "unknown";
  return {
    headline: richMessage(t.stillOwed, { customer }),
    detail: text.refundReasons[reason],
    steps: [
      t.findPayment,
      reason === "charge_for_pending_refund_disputed" ? t.answerDispute : richMessage(t.sendAgain, repay),
      t.comeBack,
    ],
  };
}

function automaticRefundMessage({ facts, text, locale }: AlertContext, detail: ReactNode): AlertBody {
  const t = text.alert;
  const customer = <bdi>{facts.customerName}</bdi>;
  // Nothing is sending the money any more, and there may be no refund to check for.
  if (facts.refundStopped) {
    const amount = <Money cents={owedCents(facts)} locale={locale} />;
    return {
      headline: richMessage(text.money.refundStopped, { customer }),
      detail,
      steps: [t.findPayment, richMessage(t.refundStopped, { customer, amount }), t.comeBack],
    };
  }
  return {
    headline: richMessage(automaticRefundText(facts.paymentStatus, t), { customer }),
    detail,
    steps: [t.checkRefund],
  };
}

/** What the dark panel says for each kind of alert (build notes 12, "Alert panel"). */
export function adminOrderAlertMessage(type: OrderAlertType, context: AlertContext): AdminOrderAlertMessage {
  const { facts, text, locale } = context;
  const t = text.alert;
  const amount = facts.paidCents === null ? null : <Money cents={facts.paidCents} locale={locale} />;
  switch (type) {
    case "refund_failed":
      return { amount, ...refundFailedMessage(context) };
    case "auto_refund_order_not_payable": {
      const lateBy = facts.lateByMinutes;
      const detail = lateBy === null ? null : formatPlural(t.lateBy, lateBy, locale);
      return { amount, ...automaticRefundMessage(context, detail) };
    }
    case "auto_refund_amount_mismatch": {
      const total = <Money cents={facts.totalCents} locale={locale} />;
      return { amount, ...automaticRefundMessage(context, richMessage(t.orderTotal, { total })) };
    }
    case "webhook_processing_failed":
      return { amount: null, headline: null, detail: t.webhook, steps: [t.compare] };
  }
}
