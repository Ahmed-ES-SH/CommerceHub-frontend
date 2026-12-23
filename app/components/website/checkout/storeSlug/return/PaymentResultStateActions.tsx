"use client";

import type { ReactNode } from "react";
import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { refundViews, type PaymentStateView } from "@/app/helpers/website/paymentOutcome";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { OrderActionNotice, UnpaidOrderActions } from "@/app/hooks/website/useUnpaidOrderActions";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import type { Messages } from "@/app/lib/global/translations";
import { cn } from "@/app/lib/global/utils";

/** The order is over, and the bag is what the shopper goes on with. */
const BACK_TO_BAG_VIEWS: readonly PaymentStateView[] = ["notPayable", "expired", "cancelled"];

type Props = {
  locale: Locale;
  view: PaymentStateView;
  actions: UnpaidOrderActions;
  onCheckAgain: () => void;
  onSeeOrder: () => void;
};

function noticeText(notice: OrderActionNotice, t: Messages["paymentResult"], locale: Locale): ReactNode {
  return notice.kind === "cancelWait" ? formatPlural(t.cancelWait, notice.seconds, locale) : t[notice.kind];
}

export default function PaymentResultStateActions({ locale, view, actions, onCheckAgain, onSeeOrder }: Props) {
  const t = useTranslation("paymentResult");
  const { running, isBusy, mustWait, notice } = actions;

  return (
    <div
      className={cn(
        "flex w-full flex-col items-stretch gap-3",
        "sm:flex-row sm:flex-wrap sm:items-center sm:justify-center",
      )}
    >
      {view === "takingLonger" && (
        <PillButton variant="line" onClick={onCheckAgain} className="min-h-12">
          {t.checkAgain}
        </PillButton>
      )}
      {view === "notPaid" && (
        <>
          {/* aria-disabled, not disabled: the pressed button keeps the focus while it is busy. */}
          <PillButton
            variant="accent"
            onClick={actions.continuePayment}
            aria-disabled={isBusy}
            aria-busy={running === "continue"}
            className="min-h-12"
          >
            {running === "continue" ? t.openingPayment : t.continuePayment}
          </PillButton>
          <PillButton
            variant="line"
            onClick={actions.cancelOrder}
            aria-disabled={isBusy || mustWait}
            aria-busy={running === "cancel"}
            className="min-h-12"
          >
            {running === "cancel" ? t.cancelling : t.cancelOrder}
          </PillButton>
          <p className="w-full text-sm text-dusk-ink">{t.cancelNote}</p>
          {/* On the page from the start, so the message that arrives later is read out. */}
          <p role="status" className="w-full text-sm font-semibold text-night-ink empty:-mt-3">
            {notice && noticeText(notice, t, locale)}
          </p>
        </>
      )}
      {BACK_TO_BAG_VIEWS.includes(view) && (
        <PillLink href={routes.cart(locale)} variant="accent" className="min-h-12">
          {t.goToCart}
        </PillLink>
      )}
      {view === "alreadyPaid" && (
        <PillButton variant="accent" onClick={onSeeOrder} className="min-h-12">
          {t.seeOrder}
        </PillButton>
      )}
      {refundViews.includes(view) && (
        <PillLink href={routes.cart(locale)} variant="line" className="min-h-12">
          {t.goToCart}
        </PillLink>
      )}
    </div>
  );
}
