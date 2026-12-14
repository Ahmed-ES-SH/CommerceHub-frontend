import { Clock, Landmark, type LucideIcon } from "lucide-react";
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
      className="flex min-w-0 flex-col justify-between gap-5 rounded-2xl bg-night-ink p-6 text-canvas-white max-sm:p-5"
    >
      <div className="flex flex-col gap-3">
        <h2 id="payouts-ready-title" className="font-heading text-[1.25rem] leading-tight font-extrabold">
          {t.ready}
        </h2>
        <p className="tnum font-heading text-[2.15rem] leading-none font-extrabold">
          <Money cents={totals.ready_to_pay_out_cents} locale={locale} />
        </p>
        <p className="text-[0.98rem] text-ink-light">
          {storeCount === 0 ? t.noStores : formatPlural(t.stores, storeCount, locale)}
        </p>
      </div>
      <dl className="flex flex-col gap-4 border-t border-ink-rule pt-5">
        <TotalRow locale={locale} icon={Clock} label={t.pending} cents={totals.pending_cents} />
        <TotalRow locale={locale} icon={Landmark} label={t.paidOut} cents={totals.paid_out_cents} />
      </dl>
    </section>
  );
}

function TotalRow({
  locale,
  icon: Icon,
  label,
  cents,
}: {
  locale: Locale;
  icon: LucideIcon;
  label: string;
  cents: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
      <dt className="flex items-center gap-2.5 text-[0.95rem] font-semibold text-ink-light">
        <span aria-hidden="true" className="grid size-10 flex-none place-items-center rounded-full bg-ink-raised">
          <Icon className="size-5" aria-hidden="true" focusable="false" />
        </span>
        {label}
      </dt>
      <dd className="tnum font-heading text-[1.35rem] font-extrabold">
        <Money cents={cents} locale={locale} />
      </dd>
    </div>
  );
}
