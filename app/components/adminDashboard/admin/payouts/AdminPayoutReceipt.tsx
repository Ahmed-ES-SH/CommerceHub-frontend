import type { ReactNode } from "react";
import AdminStoreTile from "@/app/components/adminDashboard/shared/AdminStoreTile";
import Money from "@/app/components/global/Money";
import StatusBadge from "@/app/components/global/StatusBadge";
import { payoutPreview } from "@/app/helpers/dashboard/adminPayoutAmount";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutBalance } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/* What the payout does to the store's balance, following the amount as it is typed. */
export default function AdminPayoutReceipt({
  locale,
  chosen,
  amount,
  children,
}: {
  locale: Locale;
  chosen: AdminPayoutBalance | null;
  /** The text of the amount field. */
  amount: string;
  /** The button, the last thing in the receipt. */
  children: ReactNode;
}) {
  const t = useTranslation("payouts.receipt");

  return (
    <div className="flex min-w-0 flex-col justify-between gap-5 rounded-xl bg-pavement p-5 text-night-ink max-sm:p-4">
      {chosen ? <ReceiptLines locale={locale} chosen={chosen} amount={amount} /> : <p>{t.empty}</p>}
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function ReceiptLines({ locale, chosen, amount }: { locale: Locale; chosen: AdminPayoutBalance; amount: string }) {
  const t = useTranslation("payouts.receipt");
  const { store, available_cents: available } = chosen;
  const preview = payoutPreview(amount, available);

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <AdminStoreTile store={store} className="size-16 text-[1.3rem] font-bold" />
        <div className="flex min-w-0 flex-col items-start gap-1.5">
          <p className="font-heading text-[1.2rem] leading-tight font-extrabold wrap-anywhere">
            <bdi>{store.name}</bdi>
          </p>
          {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
        </div>
      </div>
      <dl className="tnum flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <dt className="text-dusk-ink">{t.available}</dt>
          <dd className="font-bold">
            <Money cents={available} locale={locale} />
          </dd>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-4">
          <dt className="text-dusk-ink">{t.payout}</dt>
          <dd className="font-bold">
            {preview ? <Money cents={-preview.amount_cents} locale={locale} /> : <NoAmount label={t.noAmount} />}
          </dd>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 border-t-2 border-night-ink pt-3">
          <dt className="font-bold">{t.left}</dt>
          <dd className="font-heading text-[1.6rem] leading-none font-extrabold">
            {preview ? <Money cents={preview.left_cents} locale={locale} /> : <NoAmount label={t.noAmount} />}
          </dd>
        </div>
      </dl>
    </div>
  );
}

/** A dash, not $0.00, until the typed amount can be paid. */
function NoAmount({ label }: { label: string }) {
  return (
    <>
      <span aria-hidden="true">—</span>
      <span className="sr-only">{label}</span>
    </>
  );
}
