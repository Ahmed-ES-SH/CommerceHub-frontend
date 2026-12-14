import DialogShell from "@/app/components/global/DialogShell";
import Money from "@/app/components/global/Money";
import { VENDOR_CAN_CANCEL, type DeliveryStep } from "@/app/helpers/dashboard/vendorOrderView";
import { richMessage } from "@/app/helpers/global/richMessage";
import type { VendorOrderDialog as Question } from "@/app/hooks/dashboard/useVendorOrder";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";
import type { VendorOrder } from "@/app/lib/global/orderTypes";

type Text = ReturnType<typeof useTranslation<"vendorOrders.details.dialog">>;

/** What the seller is told before a step. Starting to pack ends cancelling, when cancelling exists. */
function stepText(step: DeliveryStep, t: Text): string {
  if (step === "processing") return VENDOR_CAN_CANCEL ? t.processing.text : t.processing.textNoCancel;
  return t[step].text;
}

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
  failed,
  onClose,
  onConfirm,
}: {
  locale: Locale;
  order: VendorOrder;
  question: Question | null;
  open: boolean;
  busy: boolean;
  failed: boolean;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const t = useTranslation("vendorOrders.details.dialog");
  // Nothing has been asked yet: there is nothing to put in the dialog.
  if (!question) return null;

  const copy = t[question];
  const number = <bdi dir="ltr">{order.number}</bdi>;
  const text =
    question === "cancel" ? (
      richMessage(t.cancel.text, {
        name: <bdi>{order.customer.name}</bdi>,
        total: <Money cents={order.totals.grand_total_cents} locale={locale} />,
        share: <Money cents={order.vendor_share_cents} locale={locale} />,
      })
    ) : (
      stepText(question, t)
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
      error={failed ? t.failed : null}
      variant={question === "cancel" ? "destructive" : "default"}
      onConfirm={onConfirm}
    />
  );
}
