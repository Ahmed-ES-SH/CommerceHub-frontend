import Money from "@/app/components/global/Money";
import PillLink from "@/app/components/global/PillLink";
import { withScenario } from "@/app/helpers/dashboard/adminStoresView";
import { formatPlural } from "@/app/helpers/global/formatPlural";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminSales } from "@/app/lib/dashboard/adminOverviewTypes";
import type { Locale } from "@/app/lib/global/locales";
import { routes } from "@/app/lib/global/routes";
import { cn } from "@/app/lib/global/utils";

/*
  The sales volume in three parts. The amounts under the bar say all that it
  shows, so the bar itself is hidden from screen readers. A total below zero
  can't be drawn as a part, so then only the amounts are left.
*/
export default function AdminOverviewSplit({
  locale,
  sales,
  scenario,
}: {
  locale: Locale;
  sales: AdminSales;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").split;
  const parts = [
    { id: "commission", label: t.commission, cents: sales.commission_cents, note: t.commissionNote, color: "bg-canvas-white" },
    { id: "paidOut", label: t.paidOut, cents: sales.paid_out_cents, note: formatPlural(t.payouts, sales.payout_count, locale), color: "bg-ink-haze" },
    { id: "balances", label: t.balances, cents: sales.store_balance_cents, note: t.balancesNote, color: "bg-night-ink" },
  ];
  const hasBar = sales.store_balance_cents >= 0;

  return (
    <section
      aria-labelledby="overview-split-title"
      className="flex flex-col gap-6 rounded-2xl border border-kerb-line bg-canvas-white p-6 text-night-ink max-sm:p-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="overview-split-title" className="font-heading text-[1.45rem] leading-tight font-extrabold">
          {t.title}
        </h2>
        <PillLink href={withScenario(routes.admin.payouts(locale), scenario)} className="min-h-11">
          {t.openPayouts}
        </PillLink>
      </div>
      {hasBar && (
        <div aria-hidden="true" className="flex h-12 overflow-hidden rounded-xl border-2 border-night-ink">
          {parts
            .filter((part) => part.cents > 0)
            .map((part) => (
              <span
                key={part.id}
                style={{ flexGrow: part.cents }}
                className={cn("min-w-2.5 basis-0 border-e-2 border-night-ink last:border-e-0", part.color)}
              />
            ))}
        </div>
      )}
      <dl className="grid grid-cols-1 max-md:divide-y max-md:divide-kerb-line md:grid-cols-3 md:gap-6">
        {parts.map((part) => (
          <div
            key={part.id}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 max-md:py-3 max-md:first:pt-0 max-md:last:pb-0 md:flex md:flex-col md:items-start md:gap-1.5"
          >
            <dt className="flex items-center gap-2.5 text-[0.98rem] font-bold">
              {hasBar && (
                <span
                  aria-hidden="true"
                  className={cn("size-4 flex-none rounded-sm border-2 border-night-ink", part.color)}
                />
              )}
              {part.label}
            </dt>
            <dd className="tnum font-heading text-[1.3rem] leading-none font-extrabold md:text-[1.5rem] xl:text-[2.1rem]">
              <Money cents={part.cents} locale={locale} />
            </dd>
            <dd className="text-[0.88rem] text-dusk-ink">{part.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
