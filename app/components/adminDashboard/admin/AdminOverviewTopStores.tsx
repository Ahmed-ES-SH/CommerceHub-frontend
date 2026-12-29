import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import AdminOverviewTopStore from "@/app/components/adminDashboard/admin/AdminOverviewTopStore";
import PillLink from "@/app/components/global/PillLink";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { loadPlatformStats } from "@/app/helpers/dashboard/loadAdminOverview";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { Locale } from "@/app/lib/global/locales";

/* The five stores with the highest sales volume, in one ranked list. */
export default async function AdminOverviewTopStores({ locale }: { locale: Locale }) {
  const t = getTranslations(locale, "adminOverview").topStores;
  const load = await loadPlatformStats();
  if (!load.ok) return <AdminOverviewFailure part="topStores" />;
  const stores = load.stats.top_stores;
  const firstSales = stores[0]?.sales_volume_cents ?? 0;

  return (
    <section
      aria-labelledby="overview-top-stores-title"
      className="flex min-w-0 flex-col gap-3 border-t-2 border-night-ink pt-4 text-night-ink"
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <h2 id="overview-top-stores-title" className="text-[1.15rem] leading-tight font-bold wrap-anywhere">
            {t.title}
          </h2>
          <p className="text-sm text-dusk-ink">{t.subtitle}</p>
        </div>
        <PillLink href={storesHref(locale, {})} variant="line" className="min-h-11">
          {t.seeAll}
        </PillLink>
      </div>
      {stores.length === 0 ? (
        <p className="text-sm text-dusk-ink">{t.none}</p>
      ) : (
        <ol className="divide-y divide-kerb-line">
          {stores.map((store, index) => (
            <li key={store.id}>
              <AdminOverviewTopStore
                locale={locale}
                store={store}
                rank={index + 1}
                shareOfFirst={firstSales > 0 ? store.sales_volume_cents / firstSales : 0}
              />
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
