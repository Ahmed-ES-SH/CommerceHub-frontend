import type { ReactNode } from "react";
import DialogShell from "@/app/components/global/DialogShell";
import Money from "@/app/components/global/Money";
import OrderNumber from "@/app/components/global/OrderNumber";
import type { CancelQuestion } from "@/app/helpers/dashboard/cancelMyOrder";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { CancelState } from "@/app/hooks/dashboard/useCancelMyOrder";
import type { Locale } from "@/app/lib/global/locales";
import type { ShopperOrder } from "@/app/lib/global/orderTypes";

type Props = {
  order: ShopperOrder;
  locale: Locale;
  cancelState: CancelState;
};
type Text = ReturnType<typeof useTranslation<"myOrders.details">>;

export default function OrderCancelDialog({ order, locale, cancelState }: Props) {
  const t = useTranslation("myOrders.details");
  const { question, error } = cancelState;
  const amount = <Money cents={order.totals.grand_total_cents} locale={locale} />;
  const title = richMessage(question === "refund" ? t.dialog.refundTitle : t.dialog.unpaidTitle, {
    number: <OrderNumber number={order.number} />,
  });
  return (
    <DialogShell
      mode="confirm"
      open={cancelState.isOpen}
      onOpenChange={(open) => { if (!open) cancelState.close(); }}
      title={title}
      description={description(question, order, t, amount)}
      primaryLabel={question === "refund" ? t.buttons.cancelRefund : t.buttons.cancel}
      busyLabel={t.dialog.busy}
      cancelLabel={t.buttons.keepOrder}
      closeLabel={t.buttons.keepOrder}
      busy={cancelState.busy}
      error={error ? t.dialog[error] : null}
      variant="destructive"
      onConfirm={cancelState.confirm}
    />
  );
}

function description(question: CancelQuestion | null, order: ShopperOrder, text: Text, amount: ReactNode) {
  if (question !== "refund") return text.dialog.unpaidText;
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
