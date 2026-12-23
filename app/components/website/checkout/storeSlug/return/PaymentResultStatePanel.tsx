"use client";

import type { ReactNode, RefObject } from "react";
import CartBagMark from "@/app/components/website/shared/CartBagMark";
import PaymentResultHoldTime from "@/app/components/website/checkout/storeSlug/return/PaymentResultHoldTime";
import PaymentResultStateActions from "@/app/components/website/checkout/storeSlug/return/PaymentResultStateActions";
import { richMessage } from "@/app/helpers/global/richMessage";
import { storeThemeStyle } from "@/app/helpers/global/storeThemeStyle";
import { refundViews, type PaymentStateView } from "@/app/helpers/website/paymentOutcome";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { UnpaidOrderActions } from "@/app/hooks/website/useUnpaidOrderActions";
import type { Locale } from "@/app/lib/global/locales";
import type { Messages } from "@/app/lib/global/translations";
import { cn } from "@/app/lib/global/utils";
import { PAYMENT_VIEW_ICONS } from "@/app/lib/website/paymentOutcomeIcons";
import type { PaymentResult } from "@/app/lib/website/paymentResultTypes";

type Props = {
  locale: Locale;
  result: PaymentResult;
  view: PaymentStateView;
  actions: UnpaidOrderActions;
  headingRef: RefObject<HTMLHeadingElement | null>;
  onCheckAgain: () => void;
  onSeeOrder: () => void;
};

export default function PaymentResultStatePanel({
  locale,
  result,
  view,
  actions,
  headingRef,
  onCheckAgain,
  onSeeOrder,
}: Props) {
  const t = useTranslation("paymentResult");
  const Icon = PAYMENT_VIEW_ICONS[view];

  return (
    <div className="site-wrap py-12">
      <section className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
        <div aria-hidden="true" style={storeThemeStyle(result.store.theme)}>
          <CartBagMark store={result.store} icons={result.items.map((line) => line.icon)} />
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
        <p className="max-w-[46ch] text-dusk-ink">{stateText(view, t, result, locale)}</p>
        {view === "confirming" && <p className="text-sm text-dusk-ink">{t.checkingPayment}</p>}
        {refundViews.includes(view) && (
          <p dir="ltr" className="tnum font-semibold text-night-ink">
            {result.orderNumber}
          </p>
        )}
        <PaymentResultStateActions
          locale={locale}
          view={view}
          actions={actions}
          onCheckAgain={onCheckAgain}
          onSeeOrder={onSeeOrder}
        />
      </section>
    </div>
  );
}

function stateText(
  view: PaymentStateView,
  t: Messages["paymentResult"],
  { orderNumber, payment, totals, paymentCameTooLate }: PaymentResult,
  locale: Locale,
): ReactNode {
  const { text } = t.states[view];
  if (view === "notPaid" && payment) {
    return richMessage(text, {
      time: <PaymentResultHoldTime iso={payment.holdUntil} locale={locale} />,
      total: <bdi dir="ltr">{totals.total}</bdi>,
    });
  }
  if (view === "alreadyPaid") return richMessage(text, { order: <bdi dir="ltr">{orderNumber}</bdi> });
  // The reason the money is on its way back.
  if (refundViews.includes(view) && paymentCameTooLate) return `${t.latePayment} ${text}`;
  return text;
}
