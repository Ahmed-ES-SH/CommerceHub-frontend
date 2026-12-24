import type { AdminOrderCancelFacts } from "@/app/components/adminDashboard/admin/orders/orderNumber/AdminOrderCancel";
import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import Money from "@/app/components/global/Money";
import OrderNumber from "@/app/components/global/OrderNumber";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  The question before "Cancel and refund". The money-destroying button is
  filled Error Brick.
*/
export default function AdminOrderCancelDialog({
  locale,
  order,
  open,
  busy,
  error,
  onClose,
  onConfirm,
}: {
  locale: Locale;
  order: AdminOrderCancelFacts;
  open: boolean;
  busy: boolean;
  /** Why nothing was saved; null without a failed try. */
  error: string | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const t = useTranslation("adminOrderDetails.dialog");

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={richMessage(t.title, { number: <OrderNumber number={order.number} /> })}
      description={
        <>
          {richMessage(t.text, {
            customer: <bdi>{order.customerName}</bdi>,
            store: <bdi>{order.storeName}</bdi>,
            total: <Money cents={order.totalCents} locale={locale} />,
            share: <Money cents={order.shareCents} locale={locale} />,
          })}
          {order.couponCode && (
            <span className="mt-2 block">
              {richMessage(t.coupon, { code: <bdi dir="ltr">{order.couponCode}</bdi> })}
            </span>
          )}
        </>
      }
      confirmLabel={t.confirm}
      busyLabel={t.busy}
      cancelLabel={t.keep}
      closeLabel={t.close}
      busy={busy}
      error={error}
      variant="destructive"
      onConfirm={onConfirm}
    />
  );
}
