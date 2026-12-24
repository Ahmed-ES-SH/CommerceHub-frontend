import DialogShell from "@/app/components/global/DialogShell";
import Money from "@/app/components/global/Money";
import OrderNumber from "@/app/components/global/OrderNumber";
import type { VendorOrderQuestion } from "@/app/helpers/dashboard/changeVendorOrder";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

/*
  The question before a change (build notes 7). Moving delivery forward and
  cancelling cannot be undone, so each one asks first. The cancel question
  names the customer, what they get back and the share that leaves the
  balance, all from the order.
*/
export default function VendorOrderDialog({
  locale,
  order,
  question,
  open,
  busy,
  error,
  onClose,
  onConfirm,
}: {
  locale: Locale;
  order: VendorOrder;
  question: VendorOrderQuestion | null;
  open: boolean;
  busy: boolean;
  error: "failed" | "tooMany" | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const t = useTranslation("vendorOrders.details.dialog");
  // Nothing has been asked yet: there is nothing to put in the dialog.
  if (!question) return null;

  const copy = t[question];
  const number = <OrderNumber number={order.number} />;
  const text =
    question === "cancel" ? (
      richMessage(t.cancel.text, {
        name: <bdi>{order.customer.name}</bdi>,
        total: <Money cents={order.totals.grand_total_cents} locale={locale} />,
        share: <Money cents={order.vendor_share_cents} locale={locale} />,
      })
    ) : (
      t[question].text
    );

  return (
    <DialogShell
      mode="confirm"
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
      title={richMessage(copy.title, { number })}
      description={text}
      primaryLabel={copy.confirm}
      busyLabel={t.busy}
      cancelLabel={question === "cancel" ? t.cancel.keep : t.notYet}
      closeLabel={t.close}
      busy={busy}
      error={error ? t[error] : null}
      variant={question === "cancel" ? "destructive" : "default"}
      onConfirm={onConfirm}
    />
  );
}
