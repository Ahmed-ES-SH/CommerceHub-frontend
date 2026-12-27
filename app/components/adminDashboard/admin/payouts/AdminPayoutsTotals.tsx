import { Banknote, Clock, type LucideIcon } from "lucide-react";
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
      className="grid gap-5 rounded-2xl bg-night-ink p-5 text-canvas-white sm:p-6 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] md:items-center"
    >
      <div className="flex min-w-0 flex-col gap-1.5">
        <h2
          id="payouts-ready-title"
          className="flex items-center gap-2.5 text-[0.88rem] leading-snug font-semibold text-ink-mist"
        >
          <span aria-hidden="true" className="h-0.5 w-2.5 flex-none bg-marigold" />
          {t.ready}
        </h2>
        {/* Smaller on narrow phones, where "123,456.78 US$" would not fit at 2rem. */}
        <p className="tnum font-heading text-[clamp(1.625rem,14vw_-_1.6rem,2rem)] min-[26rem]:text-[clamp(2rem,6vw,2.75rem)] leading-none font-extrabold whitespace-nowrap [font-stretch:118%]">
          <Money cents={totals.ready_to_pay_out_cents} locale={locale} />
        </p>
        <p className="text-[0.92rem] leading-snug text-ink-haze">
          {storeCount === 0 ? t.noStores : formatPlural(t.stores, storeCount, locale)}
        </p>
      </div>
      <dl className="flex flex-col gap-4 border-t border-ink-rule pt-4 md:border-t-0 md:border-s md:ps-6 md:pt-0">
        <Metric icon={Clock} label={t.pending} cents={totals.pending_cents} locale={locale} />
        <Metric icon={Banknote} label={t.paidOut} cents={totals.paid_out_cents} locale={locale} />
      </dl>
    </section>
  );
}

function Metric({
  icon: Icon,
  label,
  cents,
  locale,
}: {
  icon: LucideIcon;
  label: string;
  cents: number;
  locale: Locale;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <dt className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className="inline-flex size-10 flex-none items-center justify-center rounded-full bg-ink-raised text-ink-light"
        >
          <Icon className="size-5" aria-hidden="true" focusable="false" />
        </span>
        <span className="text-[0.92rem] font-semibold text-ink-light">{label}</span>
      </dt>
      <dd className="tnum font-heading text-[1.3rem] leading-none font-extrabold whitespace-nowrap [font-stretch:115%]">
        <Money cents={cents} locale={locale} />
      </dd>
    </div>
  );
}
