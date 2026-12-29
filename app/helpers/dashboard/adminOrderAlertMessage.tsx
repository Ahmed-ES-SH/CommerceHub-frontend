import type { ReactNode } from "react";
import Money from "@/app/components/global/Money";
import { automaticRefundText } from "@/app/helpers/dashboard/automaticRefundText";
import { firstName } from "@/app/helpers/dashboard/firstName";
import { owedCents, refundCase } from "@/app/helpers/dashboard/refundCase";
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

/* Nothing is sending the money any more, and there may be no refund to check for. */
function stoppedRefundMessage({ facts, text, locale }: AlertContext, detail: ReactNode): AlertBody {
  const t = text.alert;
  const customer = <bdi>{facts.customerName}</bdi>;
  const amount = <Money cents={owedCents(facts)} locale={locale} />;
  return {
    headline: richMessage(text.money.refundStopped, { customer }),
    detail,
    steps: [t.findPayment, richMessage(t.refundStopped, { customer, amount }), t.comeBack],
  };
}

/*
  A "Refund failed" alert also stands while the request to Stripe keeps failing
  (the refund may still have been made), after it was stopped and after a later
  request worked.
*/
function refundFailedMessage(context: AlertContext): AlertBody {
  const { facts, text, locale } = context;
  const t = text.alert;
  const customer = <bdi>{facts.customerName}</bdi>;
  const amount = <Money cents={owedCents(facts)} locale={locale} />;
  const repay = { amount, customer: <bdi>{firstName(facts.customerName)}</bdi> };
  const reason = facts.refundFailureReason ?? "unknown";

  switch (refundCase(facts.paymentStatus, facts.refundStopped)) {
    case "refunded":
      return { headline: richMessage(t.refundedSince, { customer }), detail: null, steps: [t.checkRefund] };
    // CommerceHub keeps sending this request while the alert is open, so repaying by hand comes after resolving.
    case "requested":
      return {
        headline: t.requestFailing,
        detail: t.requestFailingDetail,
        steps: [t.checkBeforeRepay, t.resolveBeforeRepay, richMessage(t.repayIfMissing, repay)],
      };
    case "stopped":
      return stoppedRefundMessage(context, null);
    case "failed":
      return {
        headline: richMessage(t.stillOwed, { customer }),
        detail: text.refundReasons[reason],
        steps: [
          t.findPayment,
          reason === "charge_for_pending_refund_disputed" ? t.answerDispute : richMessage(t.sendAgain, repay),
          t.comeBack,
        ],
      };
    // No page may guess what became of the money.
    case "unknown":
      return { headline: null, detail: null, steps: [t.compare] };
  }
}

function automaticRefundMessage(context: AlertContext, detail: ReactNode): AlertBody {
  const { facts, text } = context;
  const refund = refundCase(facts.paymentStatus, facts.refundStopped);
  if (refund === "stopped") return stoppedRefundMessage(context, detail);
  // There is a refund to check for only if one was made or is still being asked for.
  const refundToCheck = refund === "refunded" || refund === "requested";
  return {
    headline: richMessage(automaticRefundText(refund, text.alert), { customer: <bdi>{facts.customerName}</bdi> }),
    detail,
    steps: [refundToCheck ? text.alert.checkRefund : text.alert.compare],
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
