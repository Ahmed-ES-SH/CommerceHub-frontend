import PillButton from "@/app/components/global/PillButton";
import PillLink from "@/app/components/global/PillLink";
import type { OrderView } from "@/app/helpers/dashboard/myOrderView";
import type { CancelState } from "@/app/hooks/dashboard/useCancelMyOrder";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import { routes } from "@/app/lib/global/routes";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = {
  order: ShopperOrder;
  view: OrderView;
  locale: Locale;
  cancelState: CancelState;
};

export default function OrderActionButtons({ order, view, locale, cancelState }: Props) {
  const t = useTranslation("myOrders.details");
  const paymentUrl = view.buttons.includes("continuePayment") ? order.checkout_url : null;
  const canCancel = view.buttons.includes("cancelUnpaid");
  const canGoToCart = view.buttons.includes("goToCart");
  if (!paymentUrl && !canCancel && !canGoToCart) return null;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      {paymentUrl && (
        // Below sm the same button rides at the bottom of the screen (OrderDetails).
        <PillLink
          href={paymentUrl}
          variant="accent"
          className="hidden min-h-11 sm:inline-flex"
        >
          {t.buttons.continuePayment}
        </PillLink>
      )}
      {canCancel && (
        <PillButton variant="line" className="min-h-11" onClick={() => cancelState.ask("unpaid")}>
          {t.buttons.cancelUnpaid}
        </PillButton>
      )}
      {canGoToCart && (
        <PillLink href={routes.cart(locale)} variant="line" className="min-h-11">
          {t.buttons.goToCart}
        </PillLink>
      )}
    </div>
  );
}
