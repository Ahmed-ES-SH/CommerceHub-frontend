"use client";

import type { ReactNode, RefObject } from "react";
import CartBagMark from "@/app/components/website/shared/CartBagMark";
import PaymentResultHoldTime from "@/app/components/website/checkout/storeSlug/return/PaymentResultHoldTime";
import PaymentResultStateActions from "@/app/components/website/checkout/storeSlug/return/PaymentResultStateActions";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { cn } from "@/app/lib/global/utils";
import { refundViews, type PaymentStateView } from "@/app/helpers/website/paymentOutcome";
import type { PaymentOrderDetails } from "@/app/helpers/website/getPaymentResult";
import type { CancelError } from "@/app/hooks/website/usePaymentResult";
import type { Locale } from "@/app/lib/global/locales";
import { PAYMENT_OUTCOME_ICONS } from "@/app/lib/website/paymentOutcomeIcons";

type PaymentTexts = typeof import("@/app/translations/en/paymentResult.json");

type Props = {
  locale: Locale;
  details: PaymentOrderDetails;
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
  details,
  view,
  cancelling,
  cancelError,
  headingRef,
  onCancel,
  onCheckAgain,
  onSeeOrder,
}: Props) {
  const t = useTranslation("paymentResult");
  const Icon = PAYMENT_OUTCOME_ICONS[view];

  return (
    <div className="site-wrap py-12">
      <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
        <div aria-hidden="true" style={storeThemeStyle(details.order.store.theme)}>
          <CartBagMark store={details.order.store} icons={details.items.map((line) => line.icon)} />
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
          <h1 ref={headingRef} tabIndex={-1} className="text-tool-title">
            {t.states[view].title}
          </h1>
        </div>
        <p className="max-w-[46ch] text-dusk-ink">
          {stateText(view, t, details, locale)}
        </p>
        {view === "confirming" && <p className="text-sm text-dusk-ink">{t.checkingPayment}</p>}
        {refundViews.includes(view) && (
          <p dir="ltr" className="tnum font-semibold text-night-ink">
            {details.order.number}
          </p>
        )}
        <PaymentResultStateActions
          locale={locale}
          storeSlug={details.order.store.slug}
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
  details: PaymentOrderDetails,
  locale: Locale,
): ReactNode {
  switch (view) {
    case "notPaid":
      return richMessage(
        details.holdUntil ? t.states.notPaid.text : t.states.notPaid.textWithoutHold,
        {
          time: details.holdUntil ? (
            <PaymentResultHoldTime iso={details.holdUntil} locale={locale} />
          ) : null,
          total: <bdi dir="ltr">{details.totals.total}</bdi>,
        },
      );
    case "alreadyPaid":
      return richMessage(t.states.alreadyPaid.text, {
        order: <bdi dir="ltr">{details.order.number}</bdi>,
      });
    case "refunding":
    case "refunded":
    case "refundFailed":
      return refundText(view, t, details);
    default:
      return t.states[view].text;
  }
}

/* The reason the money is on its way back, when the payment came too late. */
function refundText(
  view: PaymentStateView,
  t: PaymentTexts,
  details: PaymentOrderDetails,
): string {
  const text = t.states[view].text;
  return details.paymentCameTooLate ? `${t.latePayment} ${text}` : text;
}
