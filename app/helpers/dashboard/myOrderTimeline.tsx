import type { ReactNode } from "react";
import type { OrderTimelineEntry } from "@/app/components/global/OrderTimeline";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Messages } from "@/app/lib/global/translations";
import type { ShopperHistoryEntry, ShopperHistoryReason, ShopperOrder } from "@/app/lib/global/orderTypes";
import {
  Ban,
  CircleAlert,
  CircleDot,
  Clock,
  CreditCard,
  PackageCheck,
  RotateCcw,
  Settings,
  ShoppingBag,
  Truck,
  XCircle,
  type LucideIcon,
} from "lucide-react";

type TimelineText = Messages["myOrders"]["details"];

const EVENT_KEYS: Record<string, keyof TimelineText["events"]> = {
  "order:null:pending_payment": "orderPlaced",
  "order:pending_payment:confirmed": "orderConfirmed",
  "order:pending_payment:cancelled": "orderCancelled",
  "order:confirmed:cancelled": "orderCancelled",
  "order:pending_payment:expired": "orderEnded",
  "payment:unpaid:paid": "paymentReceived",
  "payment:unpaid:failed": "paymentFailed",
  "payment:failed:paid": "paymentReceived",
  "payment:paid:refund_pending": "refundStarted",
  "payment:refund_pending:refunded": "paymentRefunded",
  "payment:refund_pending:refund_failed": "refundFailed",
  "payment:refunded:refund_failed": "refundReturned",
  "delivery:unfulfilled:processing": "processingStarted",
  "delivery:processing:shipped": "orderShipped",
  "delivery:shipped:delivered": "orderDelivered",
};

const EVENT_ICONS: Record<keyof TimelineText["events"], LucideIcon> = {
  orderPlaced: ShoppingBag,
  paymentReceived: CreditCard,
  paymentFailed: CircleAlert,
  orderConfirmed: CircleDot,
  processingStarted: Settings,
  orderShipped: Truck,
  orderDelivered: PackageCheck,
  paymentRefunded: RotateCcw,
  orderCancelled: Ban,
  orderEnded: Clock,
  refundStarted: RotateCcw,
  refundFailed: XCircle,
  refundReturned: XCircle,
  statusChanged: CircleDot,
};

export function getMyOrderTimeline(
  order: ShopperOrder,
  text: TimelineText,
): OrderTimelineEntry[] {
  // A later change has a higher id. The changes of one save can share their time.
  return [...order.history]
    .sort((first, second) => second.id - first.id)
    .map((entry) => ({
      id: String(entry.id),
      title: text.events[eventKey(entry)],
      icon: eventIcon(entry),
      by: actorLabel(entry, order.store.name, text.actors),
      reason: entry.reason ? reasonText(entry.reason, order.store.name, text.reasons) : null,
      at: entry.at,
    }));
}

function eventKey(entry: ShopperHistoryEntry): keyof TimelineText["events"] {
  const key = `${entry.axis}:${entry.from ?? "null"}:${entry.to}`;
  return Object.hasOwn(EVENT_KEYS, key) ? EVENT_KEYS[key] : "statusChanged";
}

/** A store's own cancellation names the store (build notes 18, Timeline). */
function reasonText(
  reason: ShopperHistoryReason,
  storeName: string,
  reasons: TimelineText["reasons"],
): ReactNode {
  return reason === "VENDOR_CANCELLED"
    ? richMessage(reasons[reason], { store: <bdi>{storeName}</bdi> })
    : reasons[reason];
}

function eventIcon(entry: ShopperHistoryEntry) {
  const Icon = EVENT_ICONS[eventKey(entry)];
  return <Icon aria-hidden="true" className="size-5" />;
}

function actorLabel(
  entry: ShopperHistoryEntry,
  storeName: string,
  actors: TimelineText["actors"],
): string {
  if (entry.actor_type === "vendor") return storeName;
  return actors[entry.actor_type];
}
