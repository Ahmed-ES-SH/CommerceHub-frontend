"use client";

import {
  BadgeCheck,
  CircleAlert,
  CircleCheck,
  CircleSlash,
  Clock,
  CreditCard,
  Hourglass,
  LoaderCircle,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode, RefObject } from "react";
import CartBag from "@/app/components/website/shared/CartBag";
import PaymentResultHoldTime from "@/app/components/website/checkout/storeSlug/return/PaymentResultHoldTime";
import PaymentResultStateActions from "@/app/components/website/checkout/storeSlug/return/PaymentResultStateActions";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import { refundViews, type PaymentStateView } from "@/app/helpers/website/paymentOutcome";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { CancelError } from "@/app/hooks/website/usePaymentResult";
import type { Locale } from "@/app/lib/global/locales";

type PaymentTexts = typeof import("@/app/translations/en/paymentResult.json");

/* Each outcome has its own sign, so the state never depends on colour alone. */
const OUTCOME_ICONS: Record<PaymentStateView, LucideIcon> = {
  confirming: LoaderCircle,
  takingLonger: Clock,
  notPaid: CreditCard,
  expired: Hourglass,
  cancelled: CircleSlash,
  alreadyPaid: CircleCheck,
  refunding: RotateCcw,
  refunded: BadgeCheck,
  refundFailed: CircleAlert,
};

type Props = {
  locale: Locale;
  paymentResult: PaymentResult;
  view: PaymentStateView;
  cancelling: boolean;
  cancelError: CancelError | null;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onCancel: () => void;
  onCheckAgain: () => void;
  onSeeOrder: () => void;
};

export default function PaymentResultStatePanel({
  locale,
  paymentResult,
  view,
  cancelling,
  cancelError,
  headingRef,
  onCancel,
  onCheckAgain,
  onSeeOrder,
}: Props) {
  const t = useTranslation("paymentResult");
  const Icon = OUTCOME_ICONS[view];

  return (
    <div className="site-wrap py-10 sm:py-14">
      <section className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center">
          <CartBag
            store={paymentResult.order.store}
            countLabel={formatPlural(t.items, paymentResult.itemCount, locale)}
            peek={paymentResult.items.map((line) => line.icon)}
          />
          <div aria-hidden="true" className="kerb mt-1 w-[200px]" />
        </div>
        <div className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="grid size-12 shrink-0 place-items-center rounded-full bg-marigold text-night-ink"
          >
            <Icon
              className={cn(
                "size-6",
                view === "confirming" && "animate-spin",
                view === "refunding" && "rtl:-scale-x-100",
              )}
            />
          </span>
          <h1 ref={headingRef} tabIndex={-1} className="text-headline text-night-ink">
            {t.states[view].title}
          </h1>
        </div>
        <p className="max-w-[46ch] text-dusk-ink">
          {stateText(view, t, paymentResult, locale)}
        </p>
        {view === "confirming" && <p className="text-sm text-dusk-ink">{t.checkingPayment}</p>}
        {refundViews.includes(view) && (
          <p dir="ltr" className="tnum font-semibold text-night-ink">
            {paymentResult.order.number}
          </p>
        )}
        <PaymentResultStateActions
          locale={locale}
          paymentResult={paymentResult}
          view={view}
          cancelling={cancelling}
          cancelError={cancelError}
          onCancel={onCancel}
          onCheckAgain={onCheckAgain}
          onSeeOrder={onSeeOrder}
        />
      </section>
    </div>
  );
}

function stateText(
  view: PaymentStateView,
  t: PaymentTexts,
  paymentResult: PaymentResult,
  locale: Locale,
): ReactNode {
  switch (view) {
    case "notPaid":
      return richMessage(
        paymentResult.holdUntil ? t.states.notPaid.text : t.states.notPaid.textWithoutHold,
        {
          time: paymentResult.holdUntil ? (
            <PaymentResultHoldTime iso={paymentResult.holdUntil} locale={locale} />
          ) : null,
          total: <bdi dir="ltr">{paymentResult.totals.total}</bdi>,
        },
      );
    case "alreadyPaid":
      return richMessage(t.states.alreadyPaid.text, {
        order: <bdi dir="ltr">{paymentResult.order.number}</bdi>,
      });
    case "refunding":
    case "refunded":
    case "refundFailed":
      return refundText(view, t, paymentResult);
    default:
      return t.states[view].text;
  }
}

/* The reason the money is on its way back, when the payment came too late. */
function refundText(
  view: PaymentStateView,
  t: PaymentTexts,
  paymentResult: PaymentResult,
): string {
  const text = t.states[view].text;
  return paymentResult.paymentCameTooLate ? `${t.latePayment} ${text}` : text;
}
