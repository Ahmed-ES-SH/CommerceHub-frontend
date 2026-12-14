"use client";

import {
  Check,
  Circle,
  CircleAlert,
  CircleCheck,
  Clock,
  Contrast,
  Hourglass,
  PackageCheck,
  Pause,
  RefreshCcwDot,
  RotateCcw,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type {
  FulfillmentStatus,
  OrderStatus,
  PaymentStatus,
  StoreStatus,
} from "@/app/lib/global/orderTypes";
import { cn } from "@/app/lib/global/utils";

type BadgeTone = "ink" | "muted" | "error";

type BadgeMeta = {
  icon: LucideIcon;
  tone: BadgeTone;
  flipRtl?: boolean;
};

const TONE_CLASS: Record<BadgeTone, string> = {
  ink: "border-night-ink text-night-ink",
  muted: "border-dusk-ink text-dusk-ink",
  error: "border-error-brick text-error-brick",
};

const ORDER_META: Record<OrderStatus, BadgeMeta> = {
  pending_payment: { icon: Clock, tone: "ink" },
  confirmed: { icon: Check, tone: "ink" },
  expired: { icon: Hourglass, tone: "muted" },
  cancelled: { icon: X, tone: "muted" },
};

const PAYMENT_META: Record<PaymentStatus, BadgeMeta> = {
  unpaid: { icon: Circle, tone: "ink" },
  paid: { icon: CircleCheck, tone: "ink" },
  failed: { icon: CircleAlert, tone: "error" },
  refund_pending: { icon: RefreshCcwDot, tone: "ink", flipRtl: true },
  refunded: { icon: RotateCcw, tone: "muted", flipRtl: true },
  refund_failed: { icon: CircleAlert, tone: "error" },
};

const DELIVERY_META: Record<FulfillmentStatus, BadgeMeta> = {
  unfulfilled: { icon: Circle, tone: "ink" },
  processing: { icon: Contrast, tone: "ink" },
  shipped: { icon: Truck, tone: "ink", flipRtl: true },
  delivered: { icon: PackageCheck, tone: "ink" },
};

const STORE_META: Record<StoreStatus, BadgeMeta> = {
  pending: { icon: Clock, tone: "ink" },
  active: { icon: Check, tone: "ink" },
  rejected: { icon: X, tone: "muted" },
  suspended: { icon: Pause, tone: "error" },
};

export type StatusBadgeProps = (
  | { kind: "order"; status: OrderStatus }
  | { kind: "payment"; status: PaymentStatus }
  | { kind: "delivery"; status: FulfillmentStatus }
  | { kind: "store"; status: StoreStatus }
) & {
  className?: string;
};

/*
  One badge style across order, payment, delivery and store statuses (build
  notes 04): 28px white pill, 1.5px outline, distinct icon per status so it
  never relies on color alone. Needs "status" in an ancestor <TranslationsProvider>.
*/
export default function StatusBadge(props: StatusBadgeProps) {
  const t = useTranslation("status");

  let meta: BadgeMeta;
  let label: string;

  switch (props.kind) {
    case "order":
      meta = ORDER_META[props.status];
      label = t.order[props.status];
      break;
    case "payment":
      meta = PAYMENT_META[props.status];
      label = t.payment[props.status];
      break;
    case "delivery":
      meta = DELIVERY_META[props.status];
      label = t.delivery[props.status];
      break;
    case "store":
      meta = STORE_META[props.status];
      label = t.store[props.status];
      break;
  }

  const Icon = meta.icon;

  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 rounded-full border-[1.5px] bg-canvas-white px-2.5 text-[0.85rem] font-semibold whitespace-nowrap",
        TONE_CLASS[meta.tone],
        props.className,
      )}
    >
      <Icon
        className={cn("size-3.5 shrink-0", meta.flipRtl && "rtl:-scale-x-100")}
        aria-hidden="true"
        focusable="false"
      />
      <span>{label}</span>
    </span>
  );
}
