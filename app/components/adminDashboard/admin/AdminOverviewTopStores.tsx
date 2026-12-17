import AdminOverviewFailure from "@/app/components/adminDashboard/admin/AdminOverviewFailure";
import AdminOverviewTopStore from "@/app/components/adminDashboard/admin/AdminOverviewTopStore";
import PillLink from "@/app/components/global/PillLink";
import { storesHref } from "@/app/helpers/dashboard/adminStoresView";
import { getAdminTopStores } from "@/app/helpers/dashboard/getAdminOverview";
import { getTranslations } from "@/app/helpers/global/getTranslations";
import type { AdminTopStore } from "@/app/lib/dashboard/adminOverviewTypes";
import type { AdminAddress } from "@/app/lib/dashboard/adminTypes";
import type { Locale } from "@/app/lib/global/locales";

/* The five stores with the highest sales volume, in one ranked list. */
export default async function AdminOverviewTopStores({
  locale,
  address,
  scenario,
}: {
  locale: Locale;
  address: AdminAddress;
  scenario: string;
}) {
  const t = getTranslations(locale, "adminOverview").topStores;
  let stores: AdminTopStore[];
  try {
    stores = await getAdminTopStores(address);
  } catch (error) {
    console.error(error);
    return <AdminOverviewFailure part="topStores" />;
  }
  if (stores.length === 0) return null;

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
        <PillLink href={storesHref(locale, {}, scenario)} variant="line" className="min-h-11">
          {t.seeAll}
        </PillLink>
      </div>
      <ol className="divide-y divide-kerb-line">
        {stores.map((store, index) => (
          <li key={store.id}>
            <AdminOverviewTopStore
              locale={locale}
              store={store}
              rank={index + 1}
              shareOfFirst={store.sales_volume_cents / stores[0].sales_volume_cents}
              scenario={scenario}
            />
          </li>
        ))}
      </ol>
    </section>
  );
}
