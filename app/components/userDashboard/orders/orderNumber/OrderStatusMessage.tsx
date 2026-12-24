import type { ReactNode } from "react";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import MyOrderPayBy from "@/app/components/userDashboard/orders/MyOrderPayBy";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { MyOrderViewText } from "@/app/helpers/dashboard/myOrderView";
import { paidAnotherAmount } from "@/app/helpers/dashboard/orderPayment";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Text = ReturnType<typeof useTranslation<"myOrders.details">>;
type Context = { order: ShopperOrder; locale: Locale; text: Text };
type RenderMessage = (context: Context) => ReactNode;

const MESSAGE_RENDERERS: Record<MyOrderViewText, RenderMessage> = {
  waitingPayment: ({ order, locale, text }) => order.reserved_until
    ? richMessage(text.waitingPayment, { time: <MyOrderPayBy iso={order.reserved_until} locale={locale} /> })
    : text.waitingNoDeadline,
  paymentClosed: ({ text }) => text.paymentClosed,
  confirmingPayment: ({ text }) => text.confirmingPayment,
  notStarted: ({ order, text }) => richMessage(text.notStarted, { store: storeName(order) }),
  processing: ({ order, text }) => richMessage(text.processing, { store: storeName(order) }),
  shipped: ({ order, locale, text }) => order.shipped_at
    ? richMessage(text.shipped, { store: storeName(order), date: <LocalTime iso={order.shipped_at} locale={locale} kind="date" /> })
    : text.statusUnavailable,
  delivered: ({ order, locale, text }) => order.delivered_at
    ? richMessage(text.delivered, { store: storeName(order), date: <LocalTime iso={order.delivered_at} locale={locale} kind="date" /> })
    : text.statusUnavailable,
  endedUnpaid: ({ text }) => text.endedUnpaid,
  lateRefunding: refundMessage("lateRefunding", "mismatchRefunding"),
  lateRefunded: refundMessage("lateRefunded", "mismatchRefunded"),
  cancelledRefunding: refundMessage("cancelledRefunding", "mismatchRefunding"),
  cancelledRefunded: refundMessage("cancelledRefunded", "mismatchRefunded"),
  refundFailed: refundMessage("refundFailed", "mismatchRefundFailed"),
  statusUnavailable: ({ text }) => text.statusUnavailable,
};

type Props = { order: ShopperOrder; text: Text; locale: Locale; viewKey: MyOrderViewText };

export default function OrderStatusMessage({ order, text, locale, viewKey }: Props) {
  return <>{MESSAGE_RENDERERS[viewKey]({ order, text, locale })}</>;
}

function refundMessage(
  key: "lateRefunding" | "lateRefunded" | "cancelledRefunding" | "cancelledRefunded" | "refundFailed",
  mismatchKey: "mismatchRefunding" | "mismatchRefunded" | "mismatchRefundFailed",
): RenderMessage {
  return ({ order, locale, text }) => paidAnotherAmount(order)
    ? text[mismatchKey]
    : richMessage(text[key], { amount: <Money cents={order.totals.grand_total_cents} locale={locale} /> });
}

function storeName(order: ShopperOrder): ReactNode {
  return <bdi>{order.store.name}</bdi>;
}
