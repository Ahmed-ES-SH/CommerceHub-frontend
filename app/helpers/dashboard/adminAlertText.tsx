import type { ReactNode } from "react";
import Money from "@/app/components/global/Money";
import { automaticRefundText } from "@/app/helpers/dashboard/automaticRefundText";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { AdminAlert } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";

type Text = Messages["adminFrame"]["alertsPage"];

/** The sentence under an alert's title, or null when a value it needs is missing (build notes 10). */
export function adminAlertText(alert: AdminAlert, t: Text, locale: Locale): ReactNode {
  const { amount_cents: amount, order_total_cents: total, late_by_minutes: lateBy, payment_status: payment } = alert;
  switch (alert.type) {
    case "refund_failed":
      if (amount === null) return null;
      return richMessage(t.stillOwed, {
        customer: <bdi>{alert.customer.name}</bdi>,
        amount: <Money cents={amount} locale={locale} />,
      });
    case "auto_refund_order_not_payable":
      if (amount === null || lateBy === null || payment === null) return null;
      return richMessage(t.latePayment, {
        amount: <Money cents={amount} locale={locale} />,
        time: formatPlural(t.minutes, lateBy, locale),
        refund: automaticRefundText(payment, t),
      });
    case "auto_refund_amount_mismatch":
      if (amount === null || total === null || payment === null) return null;
      return richMessage(t.amountMismatch, {
        paid: <Money cents={amount} locale={locale} />,
        total: <Money cents={total} locale={locale} />,
        refund: automaticRefundText(payment, t),
      });
    case "webhook_processing_failed":
      return t.webhookText;
  }
}
