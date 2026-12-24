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
import { getTranslations } from "@/app/helpers/global/getTranslations";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { Locale } from "@/app/lib/global/locales";
import type { AdminOrder, AdminOrderHistoryEntry } from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

const ICONS: Record<AdminOrderEventKey, LucideIcon> = {
  orderPlaced: ShoppingBag,
  paymentReceived: CreditCard,
  latePayment: CreditCard,
  wrongAmount: CreditCard,
  paidAfterFailure: CreditCard,
  paymentFailed: CircleAlert,
  timeRanOut: Clock,
  expiredPaymentFailed: Clock,
  abandoned: Clock,
  storeSuspended: Clock,
  paymentNotStarted: Clock,
  customerCancelled: Ban,
  vendorCancelled: Ban,
  adminCancelled: Ban,
  refundStarted: RotateCcw,
  refundArrived: RotateCcw,
  refundFailed: CircleAlert,
  refundReturned: CircleAlert,
  processingStarted: Settings,
  shipped: Truck,
  delivered: PackageCheck,
  statusChanged: CircleDot,
};

const FAILED_EVENTS: readonly AdminOrderEventKey[] = ["paymentFailed", "refundFailed", "refundReturned"];

type EventProps = { locale: Locale; order: AdminOrder; event: AdminOrderEvent };

/* "What happened", newest first: what changed on the start side, why on the end side. */
export default function AdminOrderTimeline({ locale, order }: { locale: Locale; order: AdminOrder }) {
  const t = getTranslations(locale, "adminOrderDetails").timeline;

  return (
    <AdminOrderPanel id="order-timeline-title" title={t.title}>
      <ol aria-label={t.label} className="flex flex-col divide-y divide-kerb-line">
        {adminOrderEvents(order.history).map((event) => (
          <li
            key={event.id}
            className="grid grid-cols-1 items-start gap-4 py-4 first:pt-0 last:pb-0 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:gap-6"
          >
            <div className="flex min-w-0 items-start gap-3">
              <EventIcon event={event} />
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <EventHeading locale={locale} order={order} event={event} />
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-[0.84rem] font-semibold text-dusk-ink">{t.changed}</p>
                  {event.changes.map((change) => (
                    <StatusChange key={change.id} locale={locale} change={change} />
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
  const t = getTranslations(locale, "adminOrderDetails").timeline;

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

type ActorNames = { admin: string; system: string; stripe: string };

function actorName(actor: AdminOrderEvent["actor"], order: AdminOrder, names: ActorNames): string {
  switch (actor.actor_type) {
    case "customer":
      return actor.actor_name ?? order.customer.name;
    // A seller acts for the store, so the store is named.
    case "vendor":
      return order.store.name;
    case "admin":
      return actor.actor_name ?? names.admin;
    case "system":
      return names.system;
    case "stripe":
      return names.stripe;
  }
}

function StatusChange({ locale, change }: { locale: Locale; change: AdminOrderHistoryEntry }) {
  const t = getTranslations(locale, "adminOrderDetails").timeline;
  const status = getTranslations(locale, "status");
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
  const t = getTranslations(locale, "adminOrderDetails");
  // The amount of the message itself; without one, what the customer paid.
  const cents = event.payment?.amount_cents ?? order.paid_amount_cents ?? order.totals.grand_total_cents;
  const text = richMessage(t.timeline.events[event.key].why, {
    customer: <bdi>{order.customer.name}</bdi>,
    paid: <Money cents={cents} locale={locale} className="tnum" />,
    total: <Money cents={order.totals.grand_total_cents} locale={locale} className="tnum" />,
    reason: t.refundReasons[order.refund_failure_reason ?? "unknown"],
  });
  const sentence = event.payment ? t.timeline.fromStripe : t.timeline.notFromStripe;

  return <p className="text-[0.94rem]">{richMessage(sentence, { text })}</p>;
}
