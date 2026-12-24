import Money from "@/app/components/global/Money";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* In the resolve dialog of a failed refund: closing the alert pays nobody. */
export default function AdminRefundCaution({
  locale,
  customerName,
  cents,
}: {
  locale: Locale;
  customerName: string;
  cents: number;
}) {
  const t = useTranslation("adminFrame.alertsPage");

  return richMessage(t.refundCaution, {
    customer: <bdi>{customerName}</bdi>,
    amount: <Money cents={cents} locale={locale} />,
  });
}
