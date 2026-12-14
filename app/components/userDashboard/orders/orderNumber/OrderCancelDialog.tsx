import type { ReactNode } from "react";
import DialogShell from "@/app/components/global/DialogShell";
import Money from "@/app/components/global/Money";
import { ENABLE_CANCEL_AND_REFUND } from "@/app/helpers/dashboard/cancelMyOrder";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import useCancelMyOrder from "@/app/hooks/dashboard/useCancelMyOrder";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = {
  order: ShopperOrder;
  locale: Locale;
  cancelState: ReturnType<typeof useCancelMyOrder>;
};
type Text = ReturnType<typeof useTranslation<"myOrders.details">>;

export default function OrderCancelDialog({ order, locale, cancelState }: Props) {
  const t = useTranslation("myOrders.details");
  const dialog = cancelState.dialog;
  if (dialog === "refund" && !ENABLE_CANCEL_AND_REFUND) return null;
  const amount = <Money cents={order.totals.grand_total_cents} locale={locale} />;
  const title = richMessage(dialog === "refund" ? t.dialog.refundTitle : t.dialog.unpaidTitle, {
    number: <bdi dir="ltr">{order.number}</bdi>,
  });
  return (
    <DialogShell
      mode="confirm"
      open={dialog !== null}
      onOpenChange={(open) => { if (!open) cancelState.setDialog(null); }}
      title={title}
      description={description(dialog, order, t, amount)}
      primaryLabel={dialog === "refund" ? t.buttons.cancelRefund : t.buttons.cancel}
      busyLabel={t.dialog.busy}
      cancelLabel={t.buttons.keepOrder}
      closeLabel={t.buttons.keepOrder}
      busy={cancelState.busy}
      error={errorMessage(cancelState.error, order, t)}
      variant="destructive"
      onConfirm={cancelState.confirmCancel}
    />
  );
}

function description(dialog: "unpaid" | "refund" | null, order: ShopperOrder, text: Text, amount: ReactNode) {
  if (dialog !== "refund") return text.dialog.unpaidText;
  return (
    <>
      {richMessage(text.dialog.refundText, { amount })}
      {order.coupon_code && (
        <span className="mt-3 block">
          {richMessage(text.dialog.couponText, {
            code: <bdi dir="ltr">{order.coupon_code}</bdi>,
          })}
        </span>
      )}
    </>
  );
}

function errorMessage(code: ReturnType<typeof useCancelMyOrder>["error"], order: ShopperOrder, text: Text): ReactNode {
  if (code === "ORDER_NOT_CANCELLABLE") return richMessage(text.dialog.tooLate, { store: <bdi>{order.store.name}</bdi> });
  if (code === "ORDER_ALREADY_PAID") return text.dialog.alreadyPaid;
  if (code === "FAILED") return text.dialog.failed;
  return null;
}
