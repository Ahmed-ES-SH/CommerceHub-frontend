import Money from "@/app/components/global/Money";
import type { RefundCase } from "@/app/helpers/dashboard/refundCase";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/*
  In the resolve dialog of a failed refund: what closing the alert does about
  the customer's money. It says nothing when that can't be told.
*/
export default function AdminRefundCaution({
  locale,
  refund,
  customerName,
  cents,
}: {
  locale: Locale;
  refund: RefundCase;
  customerName: string | null;
  cents: number | null;
}) {
  const t = useTranslation("adminFrame.alertsPage");
  if (refund === "unknown" || customerName === null || cents === null) return null;

  const cautions = {
    failed: t.refundCaution,
    requested: t.stopsAutomaticRefund,
    stopped: t.stoppedRefundCaution,
    refunded: t.refundedCaution,
  };

  return (
    <p className="text-dusk-ink">
      {richMessage(cautions[refund], {
        customer: <bdi>{customerName}</bdi>,
        amount: <Money cents={cents} locale={locale} />,
      })}
    </p>
  );
}
