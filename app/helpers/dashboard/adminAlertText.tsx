import type { ReactNode } from "react";
import Money from "@/app/components/global/Money";
import { automaticRefundText } from "@/app/helpers/dashboard/automaticRefundText";
import { owedCents, refundCase } from "@/app/helpers/dashboard/refundCase";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminAlertRow } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

type Text = Messages["adminFrame"]["alertsPage"];

export function alertOwedCents({ amount_cents, order_total_cents }: AdminAlertRow): number | null {
  return owedCents({ paidCents: amount_cents, totalCents: order_total_cents });
}

/*
  Only an open alert says that money is still owed or asks for work. On a
  resolved one the admin may have paid the customer by hand, which CommerceHub
  can't see.
*/
function refundWords(state: AdminAlertRow["state"], t: Text) {
  if (state === "open") {
    return {
      failed: t.stillOwed,
      requested: t.requestFailing,
      stopped: t.refundStoppedOwed,
      refunded: t.refundedSince,
      automaticStopped: t.autoRefundStopped,
    };
  }
  return {
    failed: t.refundFailedResolved,
    requested: t.refundStoppedResolved,
    stopped: t.refundStoppedResolved,
    refunded: t.refundedSince,
    automaticStopped: t.autoRefundStoppedResolved,
  };
}

/* A refund that failed: what that means now depends on where the refund stands. */
function failedRefundSentence(alert: AdminAlertRow, t: Text, locale: Locale): ReactNode {
  const refund = refundCase(alert.payment_status, alert.is_refund_stopped);
  const cents = alertOwedCents(alert);
  if (refund === "unknown" || cents === null || alert.customer_name === null) return null;

  return richMessage(refundWords(alert.state, t)[refund], {
    customer: <bdi>{alert.customer_name}</bdi>,
    amount: <Money cents={cents} locale={locale} />,
  });
}

/* A payment that is sent back automatically: what arrived, then where the refund stands. */
function automaticRefundSentence(alert: AdminAlertRow, t: Text, locale: Locale): ReactNode {
  const { payment_status: payment, amount_cents: paid, order_total_cents: total, late_by_minutes: lateBy } = alert;
  if (payment === null || paid === null) return null;

  const refundState = refundCase(payment, alert.is_refund_stopped);
  const refund =
    refundState === "stopped" ? refundWords(alert.state, t).automaticStopped : automaticRefundText(refundState, t);
  const amount = <Money cents={paid} locale={locale} />;

  if (alert.type === "auto_refund_amount_mismatch") {
    if (total === null) return null;
    return richMessage(t.amountMismatch, { paid: amount, total: <Money cents={total} locale={locale} />, refund });
  }
  if (lateBy === null) return richMessage(t.latePaymentNoTime, { amount, refund });
  return richMessage(t.latePayment, { amount, time: formatPlural(t.minutes, lateBy, locale), refund });
}

/**
 * The sentence of an alert, the same on every page that shows one. Null when a
 * value it needs is missing or its payment says something no sentence covers:
 * then only the alert's title is shown.
 */
export function adminAlertText(alert: AdminAlertRow, t: Text, locale: Locale): ReactNode {
  if (alert.type === "webhook_processing_failed") return t.webhookText;
  return alert.type === "refund_failed"
    ? failedRefundSentence(alert, t, locale)
    : automaticRefundSentence(alert, t, locale);
}
