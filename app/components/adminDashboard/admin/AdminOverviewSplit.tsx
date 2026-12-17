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
    { id: "commission", label: t.commission, cents: sales.commission_cents, note: t.commissionNote, color: "bg-awning-cobalt" },
    { id: "paidOut", label: t.paidOut, cents: sales.paid_out_cents, note: formatPlural(t.payouts, sales.payout_count, locale), color: "bg-ink-haze" },
    { id: "balances", label: t.balances, cents: sales.store_balance_cents, note: t.balancesNote, color: "bg-night-ink" },
  ];
  const hasBar = sales.store_balance_cents >= 0;

  return (
    <section
      aria-labelledby="overview-split-title"
      className="flex min-w-0 flex-col gap-4 border-t-2 border-night-ink pt-4 text-night-ink"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="overview-split-title" className="text-[1.15rem] leading-tight font-bold wrap-anywhere">
          {t.title}
        </h2>
        <PillLink href={withScenario(routes.admin.payouts(locale), scenario)} variant="line" className="min-h-11">
          {t.openPayouts}
        </PillLink>
      </div>
      {hasBar && (
        <div aria-hidden="true" className="flex h-6 overflow-hidden rounded-md bg-pavement-deep">
          {parts
            .filter((part) => part.cents > 0)
            .map((part) => (
              <span
                key={part.id}
                style={{ flexGrow: part.cents }}
                className={cn("min-w-2.5 basis-0 border-e-2 border-canvas-white last:border-e-0", part.color)}
              />
            ))}
        </div>
      )}
      <dl className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {parts.map((part) => (
          <div
            key={part.id}
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 gap-y-1 md:flex md:flex-col md:items-start md:gap-1"
          >
            <dt className="flex min-w-0 items-center gap-2 text-[0.92rem] font-semibold">
              {hasBar && (
                <span aria-hidden="true" className={cn("size-3 flex-none rounded-sm", part.color)} />
              )}
              {part.label}
            </dt>
            <dd className="tnum font-heading text-[1.35rem] leading-none font-extrabold">
              <Money cents={part.cents} locale={locale} />
            </dd>
            <dd className="col-span-2 text-sm text-dusk-ink md:col-span-1">{part.note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
