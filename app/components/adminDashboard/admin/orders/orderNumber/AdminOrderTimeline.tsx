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
  type LucideIcon,
} from "lucide-react";
import AdminOrderPanel from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderPanel";
import LocalTime from "@/app/components/global/LocalTime";
import Money from "@/app/components/global/Money";
import {
  adminOrderEvents,
  type AdminOrderEvent,
  type AdminOrderEventKey,
} from "@/app/helpers/dashboard/adminOrderTimeline";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
import type { Locale } from "@/app/lib/global/locales";
import type { OrderHistoryEntry } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

const ICONS: Record<AdminOrderEventKey, LucideIcon> = {
  orderPlaced: ShoppingBag,
  paymentReceived: CreditCard,
  latePayment: CreditCard,
  wrongAmount: CreditCard,
  paymentFailed: CircleAlert,
  timeRanOut: Clock,
  expiredPaymentFailed: Clock,
  abandoned: Clock,
  storeSuspended: Clock,
  customerCancelled: Ban,
  vendorCancelled: Ban,
  adminCancelled: Ban,
  mismatchCancelled: Ban,
  refundStarted: RotateCcw,
  refundArrived: RotateCcw,
  refundFailed: CircleAlert,
  processingStarted: Settings,
  shipped: Truck,
  delivered: PackageCheck,
  statusChanged: CircleDot,
};

const FAILED_EVENTS: readonly AdminOrderEventKey[] = ["paymentFailed", "refundFailed"];

/* "What happened", newest first: what changed on the start side, why on the end side. */
export default function AdminOrderTimeline({ locale, order }: { locale: Locale; order: AdminOrderProgress }) {
  const t = useTranslation("adminOrderDetails.timeline");

  return (
    <AdminOrderPanel id="order-timeline-title" title={t.title}>
      <ol aria-label={t.label} className="flex flex-col divide-y divide-kerb-line">
        {adminOrderEvents(order).map((event) => (
          <li
            key={event.at}
            className="grid grid-cols-1 items-start gap-4 py-4 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-6"
          >
            <div className="flex min-w-0 items-start gap-3">
              <EventIcon event={event} />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <EventHeading locale={locale} order={order} event={event} />
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-[0.84rem] font-semibold text-dusk-ink">{t.changed}</p>
                  {event.changes.map((change) => (
                    <StatusChange key={`${change.axis}-${change.to}`} change={change} />
                  ))}
                </div>
              </div>
            </div>
            <div className="flex min-w-0 flex-col gap-1 border-s-2 border-kerb-line ps-3">
              <p className="text-[0.84rem] font-semibold text-dusk-ink">{t.why}</p>
              <EventReason locale={locale} order={order} event={event} />
            </div>
          </li>
        ))}
      </ol>
    </AdminOrderPanel>
  );
}

type ActorNames = { admin: string; system: string; stripe: string };

type EventProps = { locale: Locale; order: AdminOrderProgress; event: AdminOrderEvent };

function EventIcon({ event }: { event: AdminOrderEvent }) {
  const Icon = ICONS[event.key];

  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid size-9 flex-none place-items-center rounded-full",
        FAILED_EVENTS.includes(event.key) ? "bg-error-brick text-canvas-white" : "bg-pavement text-night-ink",
      )}
    >
      <Icon className="size-4" focusable="false" />
    </span>
  );
}

function EventHeading({ locale, order, event }: EventProps) {
  const t = useTranslation("adminOrderDetails.timeline");

  return (
    <div className="flex min-w-0 flex-col gap-0.5">
      <h3 className="text-[1rem] font-bold">{t.events[event.key].title}</h3>
      <p className="text-[0.9rem] text-dusk-ink">
        <bdi>{actorName(event.actor, order, t.actors)}</bdi>
        {" · "}
        <LocalTime iso={event.at} locale={locale} kind="dateTime" />
      </p>
    </div>
  );
}

function actorName(actor: AdminOrderEvent["actor"], order: AdminOrderProgress, names: ActorNames): string {
  switch (actor.actor_type) {
    case "customer":
      return actor.actor_name ?? order.customer_name;
    case "vendor":
      return order.store_name;
    case "admin":
      return actor.actor_name ?? names.admin;
    case "system":
      return names.system;
    case "stripe":
      return names.stripe;
  }
}

function StatusChange({ change }: { change: OrderHistoryEntry }) {
  const t = useTranslation("adminOrderDetails.timeline");
  const status = useTranslation("status");
  const parts = { order: status.orderLabel, payment: status.paymentLabel, delivery: status.deliveryLabel };
  const names: Record<string, string> = status[change.axis];
  const part = parts[change.axis];
  const to = names[change.to];

  return (
    <p className="text-[0.94rem] font-semibold">
      {change.from === null
        ? richMessage(t.firstChange, { part, to })
        : richMessage(t.change, { part, from: names[change.from], to })}
    </p>
  );
}

function EventReason({ locale, order, event }: EventProps) {
  const t = useTranslation("adminOrderDetails.timeline");
  const reasons = useTranslation("adminOrderDetails.refundReasons");
  const text = richMessage(t.events[event.key].why, {
    customer: <bdi>{order.customer_name}</bdi>,
    paid: order.paid_cents !== null && <Money cents={order.paid_cents} locale={locale} className="tnum" />,
    total: <Money cents={order.total_cents} locale={locale} className="tnum" />,
    reason: reasons[order.refund_failure_reason ?? "unknown"],
  });

  return <p className="text-[0.94rem]">{richMessage(event.fromStripe ? t.fromStripe : t.notFromStripe, { text })}</p>;
}
