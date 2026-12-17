import { CircleAlert } from "lucide-react";
import Money from "@/app/components/global/Money";
import PillButton from "@/app/components/global/PillButton";
import { richMessage } from "@/app/helpers/global/richMessage";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutBalance } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/* Brings the store into the form, or says why it can't be paid. */
export default function AdminPayoutAction({
  locale,
  balance,
  isChosen,
  onPick,
}: {
  locale: Locale;
  balance: AdminPayoutBalance;
  isChosen: boolean;
  onPick: (storeId: string) => void;
}) {
  const t = useTranslation("payouts");
  const { store, available_cents: available } = balance;

  if (available < 0) {
    return (
      <span className="inline-flex items-start gap-1.5 text-start text-[0.88rem] font-semibold text-error-brick">
        <CircleAlert className="mt-0.5 size-4 flex-none" aria-hidden="true" focusable="false" />
        <span>{richMessage(t.balances.owes, { amount: <Money cents={-available} locale={locale} /> })}</span>
      </span>
    );
  }
  if (available === 0) return <span className="text-[0.88rem] text-dusk-ink">{t.balances.nothingToPay}</span>;
  if (isChosen) return <span className="text-[0.88rem] font-semibold text-dusk-ink">{t.balances.inForm}</span>;
  return (
    <PillButton variant="line" className="min-h-11 whitespace-nowrap" onClick={() => onPick(store.id)}>
      {t.balances.useInForm}
      <span className="sr-only">
        {" "}
        (<bdi>{store.name}</bdi>)
      </span>
    </PillButton>
  );
}
