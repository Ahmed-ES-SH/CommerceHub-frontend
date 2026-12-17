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
}: {
  locale: Locale;
  chosen: AdminPayoutBalance | null;
  /** The text of the amount field. */
  amount: string;
}) {
  const t = useTranslation("payouts.receipt");

  return (
    <div className="flex min-w-0 flex-col gap-3 border-t border-kerb-line pt-3 text-night-ink @[40rem]:mt-8 @[40rem]:border-s-2 @[40rem]:border-kerb-line @[40rem]:border-t-0 @[40rem]:ps-4 @[40rem]:pt-0">
      {chosen ? <ReceiptLines locale={locale} chosen={chosen} amount={amount} /> : <p className="text-[0.88rem] text-dusk-ink">{t.empty}</p>}
    </div>
  );
}

function ReceiptLines({ locale, chosen, amount }: { locale: Locale; chosen: AdminPayoutBalance; amount: string }) {
  const t = useTranslation("payouts.receipt");
  const { store, available_cents: available } = chosen;
  const preview = payoutPreview(amount, available);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <AdminStoreTile store={store} size={32} className="size-8 flex-none" />
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <p className="text-[0.9rem] leading-tight font-bold wrap-anywhere">
            <bdi>{store.name}</bdi>
          </p>
          {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
        </div>
      </div>
      <dl className="tnum flex flex-col gap-2 text-[0.88rem]">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <dt className="text-dusk-ink">{t.available}</dt>
          <dd className="font-semibold">
            <Money cents={available} locale={locale} />
          </dd>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <dt className="text-dusk-ink">{t.payout}</dt>
          <dd className="font-semibold">
            {preview ? <Money cents={-preview.amount_cents} locale={locale} /> : <NoAmount label={t.noAmount} />}
          </dd>
        </div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t-2 border-night-ink pt-2">
          <dt className="font-bold">{t.left}</dt>
          <dd className="text-[1.15rem] leading-none font-bold">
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
