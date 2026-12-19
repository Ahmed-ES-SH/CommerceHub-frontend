import { Wallet } from "lucide-react";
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
    <div className="flex h-full min-w-0 flex-col gap-4 rounded-[14px] border border-kerb-line bg-pavement p-4 text-night-ink sm:p-5">
      {chosen ? (
        <ReceiptLines locale={locale} chosen={chosen} amount={amount} />
      ) : (
        <div className="flex flex-1 flex-col justify-center gap-3 py-6">
          <span
            aria-hidden="true"
            className="inline-flex size-11 flex-none items-center justify-center rounded-full border border-kerb-line bg-canvas-white text-dusk-ink"
          >
            <Wallet className="size-5" aria-hidden="true" focusable="false" />
          </span>
          <p className="max-w-[28ch] text-[0.9rem] leading-snug text-dusk-ink">{t.empty}</p>
        </div>
      )}
    </div>
  );
}

function ReceiptLines({ locale, chosen, amount }: { locale: Locale; chosen: AdminPayoutBalance; amount: string }) {
  const t = useTranslation("payouts.receipt");
  const { store, available_cents: available } = chosen;
  const preview = payoutPreview(amount, available);

  return (
    <div className="flex flex-1 flex-col gap-4">
      <div className="flex items-center gap-3">
        <AdminStoreTile store={store} size={44} className="size-11 flex-none" />
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <p className="text-[1rem] leading-tight font-bold wrap-anywhere">
            <bdi>{store.name}</bdi>
          </p>
          {store.status === "suspended" && <StatusBadge kind="store" status="suspended" />}
        </div>
      </div>
      <dl className="tnum flex flex-1 flex-col justify-end gap-2.5 text-[0.9rem]">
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
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-t-2 border-night-ink pt-3">
          <dt className="font-bold">{t.left}</dt>
          <dd className="font-heading text-[1.6rem] leading-none font-extrabold whitespace-nowrap [font-stretch:115%]">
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
