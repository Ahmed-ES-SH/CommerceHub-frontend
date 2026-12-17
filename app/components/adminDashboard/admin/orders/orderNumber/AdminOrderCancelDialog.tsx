import ConfirmDialog from "@/app/components/global/ConfirmDialog";
import Money from "@/app/components/global/Money";
import { formatMessage } from "@/app/helpers/global/formatMessage";
import { isolate } from "@/app/helpers/global/isolate";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminOrderProgress } from "@/app/lib/dashboard/adminOrderTypes";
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
  failed,
  onClose,
  onConfirm,
}: {
  locale: Locale;
  order: AdminOrderProgress;
  open: boolean;
  busy: boolean;
  failed: boolean;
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
      title={formatMessage(t.title, { number: isolate(order.number) })}
      description={
        <>
          {richMessage(t.text, {
            customer: <bdi>{order.customer_name}</bdi>,
            store: <bdi>{order.store_name}</bdi>,
            total: <Money cents={order.total_cents} locale={locale} />,
            share: <Money cents={order.vendor_share_cents} locale={locale} />,
          })}
          {order.coupon_code && (
            <span className="mt-2 block">
              {richMessage(t.coupon, { code: <bdi dir="ltr">{order.coupon_code}</bdi> })}
            </span>
          )}
        </>
      }
      confirmLabel={t.confirm}
      busyLabel={t.busy}
      cancelLabel={t.keep}
      closeLabel={t.close}
      busy={busy}
      error={failed ? t.failed : null}
      variant="destructive"
      onConfirm={onConfirm}
    />
  );
}
