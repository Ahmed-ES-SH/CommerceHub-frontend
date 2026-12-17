import Money from "@/app/components/global/Money";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { useTranslation } from "@/app/hooks/global/useTranslations";
import type { AdminPayoutTotals } from "@/app/lib/dashboard/adminPayoutTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The money of all stores together, as the server counted it. */
export default function AdminPayoutsTotals({ locale, totals }: { locale: Locale; totals: AdminPayoutTotals }) {
  const t = useTranslation("payouts.totals");
  const storeCount = totals.payable_store_count;

  return (
    <section
      aria-labelledby="payouts-ready-title"
      className="grid grid-cols-3 divide-x divide-kerb-line overflow-hidden rounded-[14px] border border-kerb-line bg-canvas-white text-night-ink rtl:divide-x-reverse"
    >
      <div className="flex min-w-0 flex-col gap-1 px-4 py-3 max-sm:px-2.5 max-sm:py-2.5">
        <h2 id="payouts-ready-title" className="text-[0.82rem] leading-snug font-semibold text-dusk-ink">
          {t.ready}
        </h2>
        <p className="tnum text-[1.05rem] leading-tight font-bold">
          <Money cents={totals.ready_to_pay_out_cents} locale={locale} />
        </p>
        <p className="text-[0.75rem] leading-snug text-dusk-ink">
          {storeCount === 0 ? t.noStores : formatPlural(t.stores, storeCount, locale)}
        </p>
      </div>
      <Metric label={t.pending} cents={totals.pending_cents} locale={locale} />
      <Metric label={t.paidOut} cents={totals.paid_out_cents} locale={locale} />
    </section>
  );
}

function Metric({ label, cents, locale }: { label: string; cents: number; locale: Locale }) {
  return (
    <div className="flex min-w-0 flex-col gap-1 px-4 py-3 max-sm:px-2.5 max-sm:py-2.5">
      <p className="text-[0.82rem] leading-snug font-semibold text-dusk-ink">{label}</p>
      <p className="tnum text-[1.05rem] leading-tight font-bold">
        <Money cents={cents} locale={locale} />
      </p>
    </div>
  );
}
