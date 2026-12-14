"use client";

import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { refundViews, type PaymentStateView } from "@/app/helpers/website/paymentOutcome";
import type { PaymentResult } from "@/app/helpers/website/getPaymentResult";
import type { CancelError } from "@/app/hooks/website/usePaymentResult";
import type { Locale } from "@/app/lib/global/locales";
import { cn } from "@/app/lib/global/utils";
import { routes } from "@/app/lib/global/routes";

type Props = {
  locale: Locale;
  paymentResult: PaymentResult;
  view: PaymentStateView;
  cancelling: boolean;
  cancelError: CancelError | null;
  onCancel: () => void;
  onCheckAgain: () => void;
  onSeeOrder: () => void;
};

export default function PaymentResultStateActions({
  locale,
  paymentResult,
  view,
  cancelling,
  cancelError,
  onCancel,
  onCheckAgain,
  onSeeOrder,
}: Props) {
  const t = useTranslation("paymentResult");
  const errorText =
    cancelError === "ORDER_NOT_CANCELLABLE" ? t.cancelNotCancellable : t.cancelFailed;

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
          <PillLink
            href={routes.checkout(locale, paymentResult.order.store.slug)}
            variant="accent"
            className="min-h-12"
          >
            {t.continuePayment}
          </PillLink>
          <PillButton
            variant="line"
            onClick={onCancel}
            disabled={cancelling}
            className="min-h-12"
          >
            {cancelling ? t.cancelling : t.cancelOrder}
          </PillButton>
          <p className="w-full text-sm text-dusk-ink">{t.cancelNote}</p>
        </>
      )}
      {(view === "expired" || view === "cancelled") && (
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
      {cancelError && (
        <p role="status" className="w-full text-sm font-semibold text-night-ink">
          {errorText}
        </p>
      )}
    </div>
  );
}
