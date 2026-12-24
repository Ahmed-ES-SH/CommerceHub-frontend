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
import type { OrderTimelineEntry } from "@/app/components/global/OrderTimeline";
import type { OrderHistoryEntry, VendorOrder } from "@/app/lib/global/orderTypes";
import type { Messages } from "@/app/lib/global/translations";

type TimelineText = Messages["vendorOrders"]["details"]["timeline"];
type EventKey = keyof TimelineText["events"];

/*
  The history of an order, newest first, as the seller reads it (build notes
  7): every change to the order, the payment and the delivery, who made it
  and why. The shape is the one of OrderTimeline, the same as the shopper's.
*/

const EVENT_KEYS: Record<string, EventKey> = {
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

const EVENT_ICONS: Record<EventKey, LucideIcon> = {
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

function eventKey(entry: OrderHistoryEntry): EventKey {
  const key = `${entry.axis}:${entry.from ?? "null"}:${entry.to}`;
  return Object.hasOwn(EVENT_KEYS, key) ? EVENT_KEYS[key] : "statusChanged";
}

/** The customer by name; the seller is "You"; the others are the names of the notes. */
function actorLabel(entry: OrderHistoryEntry, customerName: string, actors: TimelineText["actors"]) {
  if (entry.actor_type === "customer") return <bdi>{entry.actor_name ?? customerName}</bdi>;
  return actors[entry.actor_type];
}

export function getVendorOrderTimeline(
  order: VendorOrder,
  text: TimelineText,
): OrderTimelineEntry[] {
  return [...order.history]
    .sort((first, second) => second.id - first.id)
    .map((entry) => {
      const key = eventKey(entry);
      const Icon = EVENT_ICONS[key];
      return {
        id: String(entry.id),
        title: text.events[key],
        icon: <Icon className="size-5" />,
        by: actorLabel(entry, order.customer.name, text.actors),
        reason: entry.reason ? text.reasons[entry.reason] : null,
        at: entry.at,
      };
    });
}
